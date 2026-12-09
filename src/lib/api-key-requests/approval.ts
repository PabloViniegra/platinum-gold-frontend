import type { Client } from "@libsql/client";

import { authorizeAdminPost, executeRequestDecision } from "./admin-decision";
import { adminJsonResponse } from "./admin-response";
import { identifierHash } from "./auth";
import { sendApprovalEmail, type EmailTransport, type MailboxConfig } from "./email";
import { markRequestApproved, REQUEST_STATUS } from "./repository";

type ApprovalPayload = {
	apiKey: string;
	confirmation: string;
};

function parseApproval(body: string): ApprovalPayload | null {
	try {
		const payload: ApprovalPayload = JSON.parse(body);
		if (payload === null || payload.constructor !== Object
			|| payload.apiKey?.constructor !== String || payload.confirmation?.constructor !== String) {
			return null;
		}
		const apiKey = payload.apiKey.trim();
		if (!apiKey || apiKey.length > 500 || apiKey !== payload.confirmation.trim()) return null;
		return { apiKey, confirmation: apiKey };
	} catch {
		return null;
	}
}

export async function handleRequestApproval(
	httpRequest: Request,
	client: Client,
	transport: EmailTransport,
	username: string,
	sessionSecret: string,
	requestId: string | undefined,
	nowMilliseconds: number,
	mailbox: MailboxConfig,
): Promise<Response> {
	const unauthorized = authorizeAdminPost(httpRequest, username, sessionSecret, nowMilliseconds);
	if (unauthorized) return unauthorized;
	const payload = parseApproval(await httpRequest.text());
	if (!requestId || requestId.length > 100 || !payload) {
		return adminJsonResponse("Check the API key and try again.", 400);
	}
	return executeRequestDecision(
		client,
		requestId,
		REQUEST_STATUS.APPROVING,
		identifierHash(payload.apiKey, sessionSecret),
		nowMilliseconds,
		(pending) => sendApprovalEmail(transport, pending.email, pending.firstName, payload.apiKey, pending.id, mailbox),
		(id, emailId, approvedAt) => markRequestApproved(client, id, emailId, approvedAt),
		"Approval could not be completed. Try again.",
	);
}
