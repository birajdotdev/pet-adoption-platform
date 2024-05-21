import * as y from "yup";

// Define the validation schema
const DonatePetFormSchema = y.object({
  name: y.string().required("Please enter pet name"),
  breed: y.string().required("Please enter pet breed"),
  sex: y.string().required("Please enter pet sex"),
  location: y.string().required("Please enter pet location"),
  health: y.string().required("Please enter pet health"),
  age: y.string().required("Please enter pet age"),
  image1: y.mixed().required("Please upload pet image"),
  image2: y.mixed().required("Please upload pet image"),
});

export type DonatePetFormSchemaType = y.InferType<typeof DonatePetFormSchema>;
export default DonatePetFormSchema;
