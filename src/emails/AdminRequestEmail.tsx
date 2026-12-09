import { Heading, Text } from "react-email";

import { EmailLayout, emailHeadingStyle } from "./email-layout";
import { API_KEY_USE_CASE, type ApiKeyRequest, type ApiKeyUseCase } from "../lib/api-key-requests/contracts";

type AdminRequestEmailProps = {
	request: ApiKeyRequest;
	requestId: string;
};

type DetailProps = {
	label: string;
	value: string;
};

const USE_CASE_LABELS: Record<ApiKeyUseCase, string> = {
	[API_KEY_USE_CASE.PERSONAL_PROJECT]: "Personal project",
	[API_KEY_USE_CASE.RESEARCH]: "Research",
	[API_KEY_USE_CASE.EDUCATION]: "Education",
	[API_KEY_USE_CASE.COMMERCIAL_EVALUATION]: "Commercial evaluation",
	[API_KEY_USE_CASE.OTHER]: "Other",
};

function Detail({ label, value }: DetailProps) {
	return <Text style={detailStyle}><strong>{label}:</strong> {value}</Text>;
}

export function AdminRequestEmail({ request, requestId }: AdminRequestEmailProps) {
	return (
		<EmailLayout preview={`New API access request from ${request.firstName} ${request.lastName}`}>
			<Heading as="h1" style={emailHeadingStyle}>New API access request</Heading>
			<Detail label="Name" value={`${request.firstName} ${request.lastName}`} />
			<Detail label="Email" value={request.email} />
			<Detail label="Country" value={request.country} />
			<Detail label="Occupation" value={request.occupation} />
			<Detail label="Use case" value={USE_CASE_LABELS[request.useCase]} />
			{request.useCaseDetails && <Detail label="Details" value={request.useCaseDetails} />}
			<Detail label="Request ID" value={requestId} />
		</EmailLayout>
	);
}

const detailStyle = {
	fontSize: "15px",
	lineHeight: "23px",
	margin: "0 0 9px",
};
