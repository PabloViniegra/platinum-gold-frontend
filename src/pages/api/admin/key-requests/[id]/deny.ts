import { createAdminActionRoute } from "./_action-route";
import { handleRequestDenial } from "../../../../../lib/api-key-requests/denial";

export const prerender = false;

export const POST = createAdminActionRoute(
	handleRequestDenial,
	"Denial could not be completed. Try again.",
);
