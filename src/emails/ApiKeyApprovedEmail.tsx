import { CodeInline, Heading, Text } from "react-email";

import { EmailLayout, emailHeadingStyle, emailTextStyle } from "./email-layout";

type ApiKeyApprovedEmailProps = {
	firstName: string;
	apiKey: string;
};

export function ApiKeyApprovedEmail({ firstName, apiKey }: ApiKeyApprovedEmailProps) {
	return (
		<EmailLayout preview="Your Platinum Gold API access has been approved">
			<Heading as="h1" style={emailHeadingStyle}>Your API access is approved</Heading>
			<Text style={emailTextStyle}>Hi {firstName},</Text>
			<Text style={emailTextStyle}>Your Platinum Gold API key is:</Text>
			<Text style={keyStyle}><CodeInline>{apiKey}</CodeInline></Text>
			<Text style={emailTextStyle}>
				Send it in the <CodeInline>X-API-Key</CodeInline> header. Keep it on your server and
				never include it in a public browser bundle, repository, or screenshot.
			</Text>
		</EmailLayout>
	);
}

const keyStyle = {
	backgroundColor: "#201a14",
	color: "#f0cf78",
	fontSize: "15px",
	lineHeight: "24px",
	margin: "20px 0",
	overflowWrap: "anywhere" as const,
	padding: "16px",
};
