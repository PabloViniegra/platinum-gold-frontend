import type { Client } from "@libsql/client";
import type { APIRoute } from "astro";
import {
	REQUESTS_ADMIN_EMAIL,
	REQUESTS_ADMIN_USERNAME,
	REQUESTS_FROM_ADDRESS,
	REQUESTS_SESSION_SECRET,
	REQUESTS_TURSO_DB,
	REQUESTS_TURSO_TOKEN,
	RESEND_API_KEY,
} from "astro:env/server";

import { adminJsonResponse } from "../../../../../lib/api-key-requests/admin-response";
import { getRequestsDatabase } from "../../../../../lib/api-key-requests/database";
import {
	createEmailTransport,
	parseMailboxConfig,
	type EmailTransport,
	type MailboxConfig,
} from "../../../../../lib/api-key-requests/email";

type AdminActionHandler = (
	httpRequest: Request,
	client: Client,
	transport: EmailTransport,
	username: string,
	sessionSecret: string,
	requestId: string | undefined,
	nowMilliseconds: number,
	mailbox: MailboxConfig,
) => Promise<Response>;

export function createAdminActionRoute(
	handler: AdminActionHandler,
	failureMessage: string,
): APIRoute {
	return async ({ request, params }) => {
		const mailbox = REQUESTS_FROM_ADDRESS && REQUESTS_ADMIN_EMAIL
			? parseMailboxConfig(REQUESTS_FROM_ADDRESS, REQUESTS_ADMIN_EMAIL)
			: null;
		if (!REQUESTS_ADMIN_USERNAME || !REQUESTS_SESSION_SECRET || !REQUESTS_TURSO_DB
			|| !REQUESTS_TURSO_TOKEN || !RESEND_API_KEY || !mailbox) {
			return adminJsonResponse("Administration is not configured.", 503);
		}
		try {
			const client = await getRequestsDatabase(REQUESTS_TURSO_DB, REQUESTS_TURSO_TOKEN);
			return await handler(
				request,
				client,
				createEmailTransport(RESEND_API_KEY, params.id ?? crypto.randomUUID()),
				REQUESTS_ADMIN_USERNAME,
				REQUESTS_SESSION_SECRET,
				params.id,
				Date.now(),
				mailbox,
			);
		} catch {
			return adminJsonResponse(failureMessage, 503);
		}
	};
}
