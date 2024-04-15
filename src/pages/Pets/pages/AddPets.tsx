import service from "@/appwrite/config";
import AddEditModel from "@/components/Model/AddEditModel";
import {
  petsSchema,
  petsSchemaInterface,
} from "@/types/FormSchema/modelSchema/petsSchema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { SubmitHandler, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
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
  const queryClient = useQueryClient();

  const { mutate: addPetsMn, isPending } = useMutation({
    mutationFn: (data: PetsProps) => addPets(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["pets"] });
      toast.success("Pet added successfully");
    },
    onError: () => {
      toast.error("Failed to add pet");
    },
  });

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    control,
  } = useForm<petsSchemaInterface>({
    resolver: yupResolver(petsSchema),
    defaultValues: {
      name: "Kukur",
      breed: "Pug",
      sex: "Female",
      location: "Lalitpur",
      health: "Normal",
      age: "3",
    },
  });

  const addPets = async (data: PetsProps) => {
    const img1 = await service.uploadFile(data.image1 as File);
    const img2 = await service.uploadFile(data.image2 as File);
    if (img1 && img2) {
      const response = await service.createPet({
        ...data,
        image1: img1.$id,
        image2: img2.$id,
      });
      if (response) {
        navigate(-1);
        reset();
      }
    }
  };

  const submitHandler: SubmitHandler<petsSchemaInterface> = (data) => {
    addPetsMn({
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
