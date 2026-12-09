import { Heading, Text } from "react-email";

import { EmailLayout, emailHeadingStyle, emailTextStyle } from "./email-layout";

type WaitingListEmailProps = {
	firstName: string;
};

export function WaitingListEmail({ firstName }: WaitingListEmailProps) {
	return (
		<EmailLayout preview="Your Platinum Gold API request is in the queue">
			<Heading as="h1" style={emailHeadingStyle}>Your request is in the queue</Heading>
			<Text style={emailTextStyle}>Hi {firstName},</Text>
			<Text style={emailTextStyle}>
				We received your request for access to the Platinum Gold API. Requests are reviewed
				manually, so joining the queue does not guarantee access.
			</Text>
			<Text style={emailTextStyle}>
				If access is approved, we will send your API key to this email address. You do not
				need to submit another request.
			</Text>
		</EmailLayout>
	);
}
