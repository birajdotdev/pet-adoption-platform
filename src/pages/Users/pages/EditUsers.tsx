import AddEditModel from "@/components/Model/AddEditModel";
import {
  usersSchema,
  usersSchemaInterface
} from "@/types/FormSchema/modelSchema/usersSchema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

const elements = [
  {
    label: "Name",
    placeholder: "Enter User Name",
    name: "name",
  },
  {
    label: "Email",
    placeholder: "Enter Email",
    name: "email",
  },
  
  {
    label: "User Image 1",
    placeholder: "Upload Image",
    name: "img1",
    type: "file",
    accept: "image/*",
  },
  {
    label: " User Image 2",
    placeholder: "Upload Image",
    name: "img2",
    type: "file",
    accept: "image/*",
  },
];

const EditUsers = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<usersSchemaInterface>({
    resolver: yupResolver(usersSchema),
  });

  return (
    <>
      <AddEditModel
        title="Edit Users"
        closeAction={() => navigate(-1)}
        elements={elements}
        register={register}
        onSubmit={handleSubmit(() => reset())}
        errors={errors}
      />
    </>
  );
};

export default EditUsers;
