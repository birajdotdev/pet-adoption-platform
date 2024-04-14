import * as y from "yup";

export const usersSchema = y.object({
  name: y.string().required("Please enter name"),
  breed: y.string().required("Please enter email"),
  img1: y.mixed().required("Please upload "),
  img2: y.mixed().required("Please upload "),
});

export type usersSchemaInterface = y.InferType<typeof usersSchema>;
