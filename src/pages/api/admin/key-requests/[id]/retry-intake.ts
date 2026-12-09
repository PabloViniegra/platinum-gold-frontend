import { createAdminActionRoute } from "./_action-route";
import { handleIntakeRetry } from "../../../../../lib/api-key-requests/retry-intake";

export const prerender = false;

export const POST = createAdminActionRoute(
	handleIntakeRetry,
	"Intake emails could not be recovered. Try again.",
);
