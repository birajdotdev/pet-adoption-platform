import { Resend } from "@convex-dev/resend";
import { components } from "./_generated/api";

export const resend = new Resend(components.resend, {
  testMode: process.env.RESEND_TEST_MODE !== "false",
});

const isTestMode = () => process.env.RESEND_TEST_MODE !== "false";

const splitEmails = (value?: string) =>
  (value ?? "")
    .split(",")
    .map((email) => email.trim())
    .filter(Boolean);

const emailFrom = () =>
  process.env.EMAIL_FROM ?? "Happy Paws <onboarding@resend.dev>";

export const adminRecipients = () =>
  splitEmails(process.env.NOTIFICATION_EMAILS ?? process.env.ADMIN_EMAILS);

export const sendEmail = async (
  ctx: any,
  {
    to,
    subject,
    html,
    text,
  }: {
    to: string | string[];
    subject: string;
    html?: string;
    text?: string;
  },
) => {
  if (!process.env.RESEND_API_KEY) return null;

  const recipients = (Array.isArray(to) ? to : [to])
    .filter(Boolean)
    .filter((email) => !isTestMode() || email.endsWith("@resend.dev"));

  if (!recipients.length) return null;

  try {
    return await resend.sendEmail(ctx, {
      from: emailFrom(),
      to: recipients,
      subject,
      html,
      text: text ?? html?.replace(/<[^>]*>/g, ""),
    });
  } catch (error) {
    console.error("Failed to send email", error);
    return null;
  }
};
