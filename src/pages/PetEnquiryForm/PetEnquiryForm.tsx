import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  PetEnquiryFormSchema,
  PetEnquiryFormSchemaType,
} from "@/types/PetEnquiryFormSchema";
import CustomInput from "@/components/Input/CustomInput";
import ImageComponent from "@/components/Image/ImageComponent";
import CustomTextArea from "@/components/Input/CustomTextArea";
import { useAppSelector } from "@/features/store";
import { useParams } from "react-router-dom";
import { useMutation, useQuery } from "convex/react";
import Loader from "@/components/Loader/Loader";
import Banner from "@/components/ui/banner";
import img from "@/assets/Illustrations/enquiry-form.svg";
import { toast } from "react-toastify";
import CustomButton from "@/components/Buttons/CustomButton";
import { api } from "@/convex/_generated/api";
import { useState } from "react";

interface EnquiryData {
  id: string;
  name: string;
  email: string;
  message: string;
}

const PetEnquiryForm: React.FC = () => {
  const user = useAppSelector((state) => state.auth.user);
  const { id } = useParams();
  const [isPending, setIsPending] = useState(false);
  const createPetEnquiry = useMutation(api.petEnquiries.create);

  const data = useQuery(api.pets.get, id ? { id: id as any } : "skip");

  const createEnquiryMn = async (data: EnquiryData) => {
    setIsPending(true);
    try {
      await createPetEnquiry({
        petOfInterest: data.id,
        name: data.name,
        email: data.email,
        message: data.message,
      });
      reset();
      toast.success("Enquiry submitted successfully");
    } catch {
      toast.error("Failed to submit enquiry");
    } finally {
      setIsPending(false);
    }
  };

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PetEnquiryFormSchemaType>({
    resolver: yupResolver(PetEnquiryFormSchema) as any,
    defaultValues: {
      id: id,
      name: user?.name,
      email: user?.email,
    },
  });

  const onSubmit = (data: PetEnquiryFormSchemaType) => {
    createEnquiryMn({
      id: data.id ?? id ?? "",
      name: data.name ?? "",
      email: data.email ?? "",
      message: data.message ?? "",
    });
  };

  if (data === undefined) {
    return <Loader />;
  }

  if (data === null) {
    return <div>Pet not found</div>;
  }

  return (
    <div className="space-y-14">
      <Banner
        image={img}
        title="Interested in Adopting a Pet?"
        description="If you've found a furry friend, please fill out the enquiry form below."
      />
      <div className="bg-[#F6F5F5] border rounded-3xl p-8 flex gap-10 items-center">
        <div className="flex-1">
          <ImageComponent
            src={data.image1Url}
            alt="illustration"
            className="h-full w-full object-cover rounded-3xl"
          />
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="flex-1 space-y-4">
          <CustomInput
            label="Pet ID"
            placeholder="Enter pet ID"
            name="id"
            register={register}
            errors={errors}
          />
          <CustomInput
            label="Name"
            placeholder="Enter your name"
            name="name"
            register={register}
            errors={errors}
          />
          <CustomInput
            label="Email"
            placeholder="Enter your email"
            name="email"
            type="email"
            register={register}
            errors={errors}
          />
          <CustomTextArea
            label="Message"
            placeholder="Enter your message"
            name="message"
            register={register}
            errors={errors}
          />
          <CustomButton
            type="submit"
            className="bg-violet text-white hover:bg-violet-hover text-base"
            isLoading={isPending}
            text="Submit Enquiry"
          />
        </form>
      </div>
    </div>
  );
};

export default PetEnquiryForm;
