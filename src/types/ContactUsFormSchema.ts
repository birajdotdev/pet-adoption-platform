import * as y from "yup";

const ContactUsFormSchema = y.object({
  name: y.string().required("Please enter your name"),
  email: y.string().email().required("Please enter your email address"),
  message: y.string().required("Please enter your message"),
});

export type ContactUsFormSchemaInterface = y.InferType<
  typeof ContactUsFormSchema
>;
export default ContactUsFormSchema;
