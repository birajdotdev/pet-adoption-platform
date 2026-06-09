import AddEditModel from "@/components/Model/AddEditModel";
import {
  petsSchema,
  petsSchemaInterface,
} from "@/types/FormSchema/modelSchema/petsSchema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation } from "convex/react";
import { useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { api } from "@/convex/_generated/api";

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

export interface PetsProps {
  name: string;
  breed: string;
  sex: string;
  location: string;
  health: string;
  age: string;
  image1: File;
  image2: File;
}

const AddPets = () => {
  const [isPending, setIsPending] = useState(false);
  const generateUploadUrl = useMutation(api.pets.generateUploadUrl);
  const createPet = useMutation(api.pets.create);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    control,
  } = useForm<petsSchemaInterface>({
    resolver: yupResolver(petsSchema) as any,
  });

  const uploadImage = async (file: File) => {
    const uploadUrl = await generateUploadUrl();
    const result = await fetch(uploadUrl, {
      method: "POST",
      headers: { "Content-Type": file.type },
      body: file,
    });
    const { storageId } = await result.json();
    return storageId;
  };

  const addPets = async (data: PetsProps) => {
    setIsPending(true);
    try {
      const [image1, image2] = await Promise.all([
        uploadImage(data.image1),
        uploadImage(data.image2),
      ]);

      await createPet({
        name: data.name,
        breed: data.breed,
        sex: data.sex,
        location: data.location,
        health: data.health,
        age: data.age,
        image1,
        image2,
      });

      toast.success("Pet added successfully");
      navigate("/admin/pets");
      reset();
    } catch (error) {
      toast.error("Failed to add pet");
      console.error(error);
    } finally {
      setIsPending(false);
    }
  };

  const submitHandler: SubmitHandler<petsSchemaInterface> = (data) => {
    addPets({
      name: data.name,
      breed: data.breed,
      sex: data.sex,
      location: data.location,
      health: data.health,
      age: data.age,
      image1: data.image1 as File,
      image2: data.image2 as File,
    });
  };

  return (
    <>
      <AddEditModel
        title="Add Pet"
        closeAction={() => navigate(-1)}
        elements={elements}
        register={register}
        onSubmit={handleSubmit(submitHandler)}
        errors={errors}
        isPending={isPending}
        control={control}
      />
    </>
  );
};

export default AddPets;
