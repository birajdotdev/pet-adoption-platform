import EmailTemplate from "@/components/Email/EmailTemplate";
import emailjs from "emailjs-com";

const EMAILJS_SERVICE_ID = "service_qkeqo8i";
const EMAILJS_TEMPLATE_ID = "template_5or8j4n";
const EMAILJS_USER_ID = "RblYzCBYSrlQ_BpZx";

export default async function sendWelcomeEmails({
  email,
  firstName = "User",
  product = "Pet Adoption Platform",
}: {
  email?: string;
  firstName?: string;
  product?: string;
} = {}) {
  if (!email) {
    console.log(
      "Email address is not provided. Skipping sending welcome email."
    );
    return;
  }

  const emailContent = EmailTemplate({
    firstName,
    product,
  });

  const templateParams = {
    to: email,
    from: "petAdoptionPlatform@gmail.com",
    subject: "Welcome to PetAdoptionPlatform!",
    html: emailContent,
  };

  console.log("Sending email with parameters:", templateParams);

  try {
    await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      templateParams,
      EMAILJS_USER_ID
    );
    console.log(`Email sent to ${email}`);
  } catch (error) {
    console.error(`Failed to send email to ${email}:`, error);
  }
}

sendWelcomeEmails().catch(console.error);
