import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import CustomInput from "@/components/Input/CustomInput";
import CustomSelect from "@/components/Input/CustomSelect";
import Illustration from "@/assets/Illustrations/donate-pet.svg";
import DonatePetFormSchema, {
  DonatePetFormSchemaType,
} from "@/types/DonatePetFormSchema";
import Banner from "@/components/ui/banner";
import { useMutation } from "convex/react";
import { toast } from "react-toastify";
import { useAppSelector } from "@/features/store";
import CustomButton from "@/components/Buttons/CustomButton";
import { api } from "@/convex/_generated/api";

export interface DonatedPetType {
  name: string;
  breed: string;
  sex: string;
  location: string;
  health: string;
  age: string;
  image1: File;
  image2: File;
  donorName: string;
  donorEmail: string;
}

const DonatePetForm: React.FC = () => {
  const user = useAppSelector((state) => state.auth.user);
  const generateUploadUrl = useMutation(api.donatedPets.generateUploadUrl);
  const createDonatedPet = useMutation(api.donatedPets.create);
  const [isPending, setIsPending] = React.useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    control,
  } = useForm<DonatePetFormSchemaType>({
    resolver: yupResolver(DonatePetFormSchema) as any,
  });

  const uploadImage = async (file: File) => {
    const postUrl = await generateUploadUrl();
    const result = await fetch(postUrl, {
      method: "POST",
      headers: { "Content-Type": file.type },
      body: file,
    });
    const { storageId } = await result.json();
    return storageId;
  };

  const onSubmit = async (data: DonatePetFormSchemaType) => {
    setIsPending(true);
    try {
      const [image1, image2] = await Promise.all([
        uploadImage(data.image1 as File),
        uploadImage(data.image2 as File),
      ]);

      await createDonatedPet({
        name: data.name,
        breed: data.breed,
        sex: data.sex,
        location: data.location,
        health: data.health,
        age: data.age,
        image1,
        image2,
        donorEmail: user?.email ?? "",
        donorName: user?.name ?? "Anonymous",
      });
      toast.success("Pet donated successfully");
      reset();
    } catch (error) {
      toast.error("Failed to donate pet");
    } finally {
      setIsPending(false);
    }
  };

  return (
    <div className="space-y-14">
      <Banner
        image={Illustration}
        title="Looking to donate a furry friend?"
        description="Your donation can help a pet find a loving home. Fill in the form below to donate a pet."
      />
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-[#F6F5F5] border rounded-3xl p-8 flex flex-col gap-6"
      >
        <div className="w-full grid md:grid-cols-2 sm:grid-cols-1  gap-y-4 gap-x-10">
          <CustomInput
            label="Name"
            placeholder="Enter pet's name"
            name="name"
            register={register}
            errors={errors}
          />
          <CustomInput
            label="Breed"
            placeholder="Enter pet's breed"
            name="breed"
            register={register}
            errors={errors}
          />
          <CustomSelect
            label="Sex"
            placeholder="Select pet's sex"
            name="sex"
            control={control}
            errors={errors}
            options={[
              { value: "male", label: "Male" },
              { value: "female", label: "Female" },
            ]}
          />
          <CustomInput
            label="Location"
            placeholder="Enter pet's location"
            name="location"
            register={register}
            errors={errors}
          />
          <CustomSelect
            label="Health"
            placeholder="Enter pet's health status"
            name="health"
            control={control}
            errors={errors}
            options={[
              { value: "excellent", label: "Excellent" },
              { value: "good", label: "Good" },
              { value: "fair", label: "Fair" },
              { value: "poor", label: "Poor" },
            ]}
          />
          <CustomInput
            label="Age"
            placeholder="Enter pet's age"
            name="age"
            register={register}
            errors={errors}
          />
          <CustomInput
            label="Image 1"
            name="image1"
            type="file"
            register={register}
            control={control}
            accept="image/*"
            errors={errors}
          />
          <CustomInput
            label="Image 2"
            name="image2"
            type="file"
            register={register}
            control={control}
            accept="image/*"
            errors={errors}
          />
        </div>
        <div className="flex justify-end">
          <CustomButton
            text="Submit"
            type="submit"
            isLoading={isPending}
            className="bg-violet text-white hover:bg-violet-hover text-base"
          />
        </div>
      </form>
    </div>
  );
};

export default DonatePetForm;
