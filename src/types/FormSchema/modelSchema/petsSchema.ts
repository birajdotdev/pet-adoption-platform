import * as y from "yup";

export const petsSchema = y.object({
  name: y.string().required("Please enter pet name"),
  breed: y.string().required("Please enter pet breed"),
  sex: y.string().required("Please enter pet sex"),
  location: y.string().required("Please enter pet location"),
  health: y.string().required("Please enter pet health"),
  age: y.string().required("Please enter pet age"),
  img1: y.mixed().required("Please upload image of pet"),
  img2: y.mixed().required("Please upload image of pet"),
});

export type petsSchemaInterface = y.InferType<typeof petsSchema>;
