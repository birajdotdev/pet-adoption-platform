import * as y from "yup";

export const petsSchema = y.object({
  $id: y.string(),
  name: y.string().required("Please enter pet name"),
  breed: y.string().required("Please enter pet breed"),
  sex: y.string().required("Please enter pet sex"),
  location: y.string().required("Please enter pet location"),
  health: y.string().required("Please enter pet health"),
  age: y.string().required("Please enter pet age"),
  image1: y.mixed().required("Please upload pet image"),
  image2: y.mixed().required("Please upload pet image"),
});

export type petsSchemaInterface = y.InferType<typeof petsSchema>;
