import type { Client } from "@libsql/client";

import { authorizeAdminPost, executeRequestDecision } from "./admin-decision";
import { adminJsonResponse } from "./admin-response";
import { sendDenialEmail, type EmailTransport, type MailboxConfig } from "./email";
import { markRequestDenied, REQUEST_STATUS } from "./repository";

export async function handleRequestDenial(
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
	if (!requestId || requestId.length > 100) {
		return adminJsonResponse("This request is no longer pending.", 409);
	}
	return executeRequestDecision(
		client,
		requestId,
		REQUEST_STATUS.DENYING,
		null,
		nowMilliseconds,
		(pending) => sendDenialEmail(transport, pending.email, pending.firstName, pending.id, mailbox),
		(id, emailId, deniedAt) => markRequestDenied(client, id, emailId, deniedAt),
		"Denial could not be completed. Try again.",
	);
}
