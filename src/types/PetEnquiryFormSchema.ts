import * as yup from "yup";

export const PetEnquiryFormSchema = yup.object({
  id: yup.string().required("Pet ID is required"),
  name: yup.string().required("Name is required"),
  email: yup
    .string()
    .email("Invalid email address")
    .required("Email is required"),
  message: yup.string().required("Message is required"),
});

export type PetEnquiryFormSchemaType = yup.InferType<
  typeof PetEnquiryFormSchema
>;
