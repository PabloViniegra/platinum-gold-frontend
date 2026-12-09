import { Heading, Text } from "react-email";

import { EmailLayout, emailHeadingStyle, emailTextStyle } from "./email-layout";

type ApiKeyDeniedEmailProps = {
	firstName: string;
};

export function ApiKeyDeniedEmail({ firstName }: ApiKeyDeniedEmailProps) {
	return (
		<EmailLayout preview="Your Platinum Gold API access request was not approved">
			<Heading as="h1" style={emailHeadingStyle}>Your request was not approved</Heading>
			<Text style={emailTextStyle}>Hi {firstName},</Text>
			<Text style={emailTextStyle}>
				We reviewed your request for Platinum Gold API access and are not able to grant a
				key at this time.
			</Text>
			<Text style={emailTextStyle}>You do not need to reply to this email.</Text>
		</EmailLayout>
	);
}
