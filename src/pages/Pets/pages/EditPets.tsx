import AddEditModel from "@/components/Model/AddEditModel";
import {
  petsSchema,
  petsSchemaInterface,
} from "@/types/FormSchema/modelSchema/petsSchema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQuery } from "convex/react";
import { useEffect, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { api } from "@/convex/_generated/api";
import { PetsProps } from "./AddPets";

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
  const [isPending, setIsPending] = useState(false);
  const generateUploadUrl = useMutation(api.pets.generateUploadUrl);
  const updatePet = useMutation(api.pets.update);
  const navigate = useNavigate();
  const { id } = useParams();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    control,
  } = useForm<petsSchemaInterface>({
    resolver: yupResolver(petsSchema) as any,
  });

  const pet = useQuery(api.pets.get, id ? { id: id as any } : "skip");

  const getImage = async (url: string) => {
    const response = await fetch(url);
    const blob = await response.blob();
    return new File([blob], "pet-image", { type: blob.type });
  };

  useEffect(() => {
    if (!pet) return;

    Promise.all([getImage(pet.image1Url), getImage(pet.image2Url)]).then(
      ([image1, image2]) => {
        reset({
          name: pet.name,
          breed: pet.breed,
          sex: pet.sex,
          location: pet.location,
          health: pet.health,
          age: pet.age,
          image1,
          image2,
        });
      },
    );
  }, [pet, reset]);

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

  const editPets = async (data: PetsProps) => {
    setIsPending(true);
    try {
      const [image1, image2] = await Promise.all([
        uploadImage(data.image1),
        uploadImage(data.image2),
      ]);

      await updatePet({
        id: id as any,
        name: data.name,
        breed: data.breed,
        sex: data.sex,
        location: data.location,
        health: data.health,
        age: data.age,
        image1,
        image2,
      });

      toast.success("Pet updated successfully");
      navigate("/admin/pets");
      reset();
    } catch (error) {
      toast.error("Failed to update pet");
      console.error(error);
    } finally {
      setIsPending(false);
    }
  };

  const submitHandler: SubmitHandler<petsSchemaInterface> = (data) => {
    editPets({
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
    <AddEditModel
      title="Edit Pet"
      closeAction={() => navigate(-1)}
      elements={elements}
      register={register}
      onSubmit={handleSubmit(submitHandler)}
      errors={errors}
      isLoading={pet === undefined}
      error={null}
      control={control}
      isPending={isPending}
    />
  );
};

export default EditPets;
