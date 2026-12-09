import { createAdminActionRoute } from "./_action-route";
import { handleRequestApproval } from "../../../../../lib/api-key-requests/approval";

export const prerender = false;

export const POST = createAdminActionRoute(
	handleRequestApproval,
	"Approval could not be completed. Try again.",
);
