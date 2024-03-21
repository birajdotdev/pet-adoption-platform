import * as y from "yup";

export const signupSchema = y.object({
  name: y.string().required("Please enter name"),
  email: y
    .string()
    .email("Please enter valid email")
    .required("Please enter email"),
  password: y.string().required("Please enter password"),
  confirmPassword: y
    .string()
    .oneOf([y.ref("password")], "Passwords must match")
    .required("Please confirm password"),
});

export type signupSchemaInterface = y.InferType<typeof signupSchema>;
