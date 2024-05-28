import * as yup from "yup";

const today = new Date();
const tomorrow = new Date(today.getTime() + 24 * 60 * 60 * 1000); // Add 1 day in milliseconds

export const VisitFormSchema = yup.object({
  name: yup.string().required("Name is required"),
  email: yup
    .string()
    .email("Invalid email address")
    .required("Email is required"),
  phone: yup
    .string()
    .matches(/^\d{10}$/, "Invalid phone number")
    .required("Phone number is required"),
  visitDate: yup
    .date()
    .min(tomorrow, "Visit date must be at least one day after today")
    .required("Visit date is required"),
  visitTime: yup.string().required("Visit time is required"),
  visitPurpose: yup.string().required("Visit purpose is required"),
});

export type VisitFormType = yup.InferType<typeof VisitFormSchema>;
