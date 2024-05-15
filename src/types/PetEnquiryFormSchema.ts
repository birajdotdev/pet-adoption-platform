import * as yup from "yup";

export const PetEnquiryFormSchema = yup.object({
  name: yup.string().required("Name is required"),
  email: yup
    .string()
    .email("Invalid email address")
    .required("Email is required"),
  phone: yup
    .string()
    .matches(/^\d{10}$/, "Invalid phone number")
    .optional(),
  message: yup.string().required("Message is required"),
  preferredContact: yup
    .mixed()
    .oneOf(["email", "phone"])
    .required("Preferred Contact Method is required"),
  address: yup.string().required("Address is required"),
});

export type PetEnquiryFormSchemaType = yup.InferType<
  typeof PetEnquiryFormSchema
>;
