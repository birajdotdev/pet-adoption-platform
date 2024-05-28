import { useMutation } from "@tanstack/react-query";
import emailjs from "emailjs-com";

const EMAILJS_SERVICE_ID = "service_98bom9o";
const EMAILJS_TEMPLATE_ID = "template_rqqz6vo";
const EMAILJS_USER_ID = "EV1o4Vzk2JuOiXsWf";

const useEmail = ({
  email,
  subject,
  body,
}: {
  email: string;
  subject: string;
  body: string;
}) => {
  const templateParams = {
    to: email,
    from: "petAdoptionPlatform@gmail.com",
    subject: subject,
    body: body,
  };

  const sendEmail = async () => {
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        EMAILJS_USER_ID
      );
    } catch (error) {
      console.log(`Failed to send email to ${email}:`, error);
    }
  };

  const { mutate, isPending, error } = useMutation({
    mutationFn: sendEmail,
    onSuccess: () => {
      console.log(`Email sent to ${email}`);
    },
    onError: (error) => {
      console.error(`Failed to send email to ${email}:`, error);
    },
  });

  return { sendEmail: mutate, isLoading: isPending, error };
};

export default useEmail;
