import type { Client } from "@libsql/client";

import { adminEmptyResponse, adminJsonResponse } from "./admin-response";
import { isAdminRequestAuthorized, requestHasSameOrigin } from "./auth";
import {
	beginRequestDecision,
	releaseRequestDecision,
	type ActionableApiKeyRequest,
	type REQUEST_STATUS,
} from "./repository";

export function authorizeAdminPost(
	httpRequest: Request,
	username: string,
	sessionSecret: string,
	nowMilliseconds: number,
): Response | null {
	if (!requestHasSameOrigin(httpRequest)) return adminJsonResponse("Request not allowed.", 403);
	if (!isAdminRequestAuthorized(httpRequest, username, sessionSecret, nowMilliseconds)) {
		return adminJsonResponse("Authentication required.", 401);
	}
	return null;
}

export async function executeRequestDecision(
	client: Client,
	requestId: string,
	decision: typeof REQUEST_STATUS.APPROVING | typeof REQUEST_STATUS.DENYING,
	fingerprint: string | null,
	nowMilliseconds: number,
	sendEmail: (pending: ActionableApiKeyRequest) => Promise<string>,
	markCompleted: (id: string, emailId: string, completedAt: string) => Promise<boolean>,
	failureMessage: string,
): Promise<Response> {
	try {
		const owner = crypto.randomUUID();
		const pending = await beginRequestDecision(
			client, requestId, decision, fingerprint, owner, nowMilliseconds,
		);
		if (!pending) return adminJsonResponse("This request is no longer pending.", 409);
		try {
			const emailId = await sendEmail(pending);
			if (!await markCompleted(pending.id, emailId, new Date(nowMilliseconds).toISOString())) {
				return adminJsonResponse("This request is no longer pending.", 409);
			}
		} catch {
			await releaseRequestDecision(client, requestId, decision, owner);
			throw new Error("Decision delivery failed.");
		}
		return adminEmptyResponse(204);
	} catch {
		return adminJsonResponse(failureMessage, 503);
	}
}
