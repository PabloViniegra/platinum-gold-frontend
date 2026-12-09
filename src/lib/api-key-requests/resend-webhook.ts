import type { Client } from "@libsql/client";
import type { WebhookEventPayload } from "resend";

import { readBoundedBody } from "./http-body";
import {
	EMAIL_DELIVERY_STATUS,
	reconcileIntakeDelivery,
	recordEmailDeliveryEvent,
	type EmailDeliveryStatus,
} from "./repository";

export type ResendWebhookVerifier = (
	payload: string,
	id: string,
	timestamp: string,
	signature: string,
	secret: string,
) => WebhookEventPayload;

const MAXIMUM_WEBHOOK_BYTES = 128 * 1_024;

function response(status: number): Response {
	return new Response(null, {
		status,
		headers: {
			"Cache-Control": "no-store",
			"X-Content-Type-Options": "nosniff",
		},
	});
}

const WEBHOOK_EVENT_STATUS = new Map<string, EmailDeliveryStatus>([
	["email.sent", EMAIL_DELIVERY_STATUS.SENT],
	["email.delivered", EMAIL_DELIVERY_STATUS.DELIVERED],
	["email.delivery_delayed", EMAIL_DELIVERY_STATUS.DELAYED],
	["email.complained", EMAIL_DELIVERY_STATUS.COMPLAINED],
	["email.bounced", EMAIL_DELIVERY_STATUS.BOUNCED],
	["email.failed", EMAIL_DELIVERY_STATUS.FAILED],
	["email.suppressed", EMAIL_DELIVERY_STATUS.SUPPRESSED],
]);

function header(request: Request, name: string): string {
	return request.headers.get(`webhook-${name}`)
		?? request.headers.get(`svix-${name}`)
		?? "";
}

export async function handleResendWebhook(
	request: Request,
	client: Client,
	secret: string,
	verify: ResendWebhookVerifier,
	recordedAt: string,
): Promise<Response> {
	const body = await readBoundedBody(request, MAXIMUM_WEBHOOK_BYTES);
	if (body === null) return response(413);
	const id = header(request, "id");
	const timestamp = header(request, "timestamp");
	const signature = header(request, "signature");
	if (!id || !timestamp || !signature) return response(401);

	let event: WebhookEventPayload;
	try {
		event = verify(body, id, timestamp, signature, secret);
	} catch {
		return response(401);
	}

	if (event === null || event.constructor !== Object || event.data?.constructor !== Object) {
		return response(400);
	}
	const status = WEBHOOK_EVENT_STATUS.get(event.type);
	if (!status) return response(204);
	if (!("tags" in event.data) || event.data.tags?.application !== "platinum-gold") return response(204);
	if (event.created_at?.constructor !== String) return response(400);
	const eventCreatedAtMilliseconds = Date.parse(event.created_at);
	if (!("email_id" in event.data) || event.data.email_id?.constructor !== String || event.data.email_id.length > 100
		|| !Number.isFinite(eventCreatedAtMilliseconds)) {
		return response(400);
	}

	try {
		await recordEmailDeliveryEvent(
			client, event.data.email_id, status, eventCreatedAtMilliseconds, recordedAt,
		);
		const emailEvent = event.data.tags?.event;
		const requestId = event.data.tags?.request_id;
		if (requestId?.constructor === String && requestId.length <= 100
			&& (emailEvent === "waiting-list" || emailEvent === "admin-notification")) {
			await reconcileIntakeDelivery(client, requestId, emailEvent, event.data.email_id);
		}
		return response(204);
	} catch {
		return response(503);
	}
}
