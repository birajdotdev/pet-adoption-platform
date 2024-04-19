import service from "@/appwrite/config";
import AddEditModel from "@/components/Model/AddEditModel";
import {
  petsSchema,
  petsSchemaInterface,
} from "@/types/FormSchema/modelSchema/petsSchema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { PetsProps } from "./AddPets";

type prevImgType = {
  image1: string;
  image2: string;
};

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
  const [prevImg, setPrevImg] = useState<prevImgType | null>(null);

  const queryClient = useQueryClient();

  const { mutate: editPetsMn, isPending } = useMutation({
    mutationFn: (data: PetsProps) => editPets(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["pets"] });
      toast.success("Pet added successfully");
    },
    onError: () => {
      toast.error("Failed to add pet");
    },
  });

  const getImage = async (id: string) => {
    try {
      const metaData = await service.getImage(id);
      const imageUrl = await service.getFileUrl(id);
      const imageResponse = await fetch(imageUrl);
      const imageBlob = await imageResponse.blob();
      return new File([imageBlob], metaData.name, {
        type: metaData.mimeType,
      });
    } catch (error) {
      console.error("Error fetching image metadata:", error);
      throw error;
    }
  };

  const fetchPetData = async (id: string) => {
    const response = await service.getPet(id);
    setPrevImg({
      image1: response.image1 as string,
      image2: response.image2 as string,
    });

    return {
      name: response.name,
      breed: response.breed,
      sex: response.sex,
      location: response.location,
      health: response.health,
      age: response.age,
      image1: await getImage(response.image1 as string),
      image2: await getImage(response.image2 as string),
    };
  };

  const navigate = useNavigate();
  const { id } = useParams();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    control,
  } = useForm<petsSchemaInterface>({
    resolver: yupResolver(petsSchema),
  });

  const {
    data: pet,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["pet", id],
    queryFn: () => fetchPetData(id as string),
    refetchOnMount: true,
  });

  useEffect(() => {
    if (pet) {
      reset(pet);
    }
  }, [pet, reset]);

  const editPets = async (data: PetsProps) => {
    const img1 = await service.uploadFile(data.image1 as File);
    const img2 = await service.uploadFile(data.image2 as File);
    if (img1 && img2) {
      service.deleteFile(prevImg?.image1 as string);
      service.deleteFile(prevImg?.image2 as string);

      const response = await service.updatePet(id as string, {
        ...data,
        image1: img1.$id,
        image2: img2.$id,
      });
      if (response) {
        navigate("/admin/pets");
        reset();
      }
    }
  };

  const submitHandler: SubmitHandler<petsSchemaInterface> = (data) => {
    editPetsMn({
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
        title="Edit Pet"
        closeAction={() => navigate(-1)}
        elements={elements}
        register={register}
        onSubmit={handleSubmit(submitHandler)}
        errors={errors}
        isLoading={isLoading}
        error={error}
        control={control}
        isPending={isPending}
      />
    </>
  );
};

export default EditPets;
