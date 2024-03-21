import * as y from "yup";

export const loginSchema = y.object({
  
  email: y
    .string()
    .email("Please enter valid email")
    .required("Please enter email"),
  password: y.string().required("Please enter password"),
  
});

export type loginSchemaInterface = y.InferType<typeof loginSchema>;
