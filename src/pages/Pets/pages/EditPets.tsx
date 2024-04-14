import service from "@/appwrite/config";
import AddEditModel from "@/components/Model/AddEditModel";
import {
  petsSchema,
  petsSchemaInterface,
} from "@/types/FormSchema/modelSchema/petsSchema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

const elements = [
  {
    label: "Name",
    placeholder: "Enter Pet Name",
    name: "name",
  },
  {
    label: "Breed",
    placeholder: "Enter Pet Breed",
    name: "breed",
  },
  {
    label: "Sex",
    placeholder: "Enter Sex of Pet",
    name: "sex",
  },
  {
    label: "Location",
    placeholder: "Enter Location of the Pet",
    name: "location",
  },
  {
    label: "Health",
    placeholder: "Enter Health of the Pet",
    name: "health",
  },
  {
    label: "Age",
    placeholder: "Enter Age of the Pet",
    name: "age",
  },
  {
    label: "Pet Image 1",
    placeholder: "Upload Pet Image 1",
    name: "image1",
    type: "file",
    accept: "image/*",
  },
  {
    label: "Pet Image 2",
    placeholder: "Upload Pet Image 2",
    name: "image2",
    type: "file",
    accept: "image/*",
  },
];

const EditPets = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const fetchPetData = async () => {
      const response = await service.getPet(id as string);
      if (response) {
        setValue("name", response.name);
        setValue("breed", response.breed);
        setValue("sex", response.sex);
        setValue("location", response.location);
        setValue("health", response.health);
        setValue("age", response.age);
      }
    };
    fetchPetData();
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    control,
    setValue,
  } = useForm<petsSchemaInterface>({
    resolver: yupResolver(petsSchema),
  });

  const [isLoading, setIsLoading] = useState(false);

  const submitHandler: SubmitHandler<petsSchemaInterface> = async (data) => {
    setIsLoading(true);
    try {
      const img1 = await service.uploadFile(data.image1 as File);
      const img2 = await service.uploadFile(data.image2 as File);
      if (img1 && img2) {
        const response = await service.updatePet(id as string, {
          ...data,
          image1: img1.$id,
          image2: img2.$id,
        });
        if (response) {
          navigate(-1);
          reset();
          toast.success("Pet updated successfully");
        }
      }
    } catch (error: any) {
      toast.error(
        "An error occurred while creating the pet. Please try again later."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <AddEditModel
        title="Edit Pet"
        closeAction={() => navigate(-1)}
        elements={elements}
        register={register}
        onSubmit={handleSubmit(submitHandler)}
        errors={errors}
        isLoading={isLoading}
        control={control}
      />
    </>
  );
};

export default EditPets;
