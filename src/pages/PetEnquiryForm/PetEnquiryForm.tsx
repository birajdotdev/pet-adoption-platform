import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Button } from "@/components/ui/button";
import {
  PetEnquiryFormSchema,
  PetEnquiryFormSchemaType,
} from "@/types/PetEnquiryFormSchema";
import CustomInput from "@/components/Input/CustomInput";
import CustomSelect from "@/components/Input/CustomSelect";
import ImageComponent from "@/components/Image/ImageComponent";
import CustomTextArea from "@/components/Input/CustomTextArea";
import { useAppSelector } from "@/features/store";
import { useParams } from "react-router-dom";
import service from "@/appwrite/config";
import { useMutation, useQuery } from "@tanstack/react-query";
import Loader from "@/components/Loader/Loader";
import Banner from "@/components/ui/banner";
import img from "@/assets/Illustrations/enquiry-form.svg";
import { toast } from "react-toastify";
import CustomButton from "@/components/Buttons/CustomButton";

interface EnquiryData {
  id: string;
  name: string;
  email: string;
  message: string;
}

const PetEnquiryForm: React.FC = () => {
  const user = useAppSelector((state) => state.auth.user);
  const { id } = useParams();

  const { data, isLoading, error } = useQuery({
    queryKey: ["petsDetails", id],
    queryFn: () => service.getPet(id as string),
    refetchOnMount: true,
  });

  const { mutate: createEnquiryMn, isPending } = useMutation({
    mutationFn: (data: EnquiryData) => service.createPetEnquiry(data),
    onSuccess: () => {
      reset();
      toast.success("Enquiry submitted successfully");
    },
    onError: () => {
      toast.error("Failed to submit enquiry");
    },
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PetEnquiryFormSchemaType>({
    resolver: yupResolver(PetEnquiryFormSchema),
    defaultValues: {
      id: id,
      name: user?.name,
      email: user?.email,
    },
  });

  const onSubmit = (data: PetEnquiryFormSchemaType) => {
    createEnquiryMn(data);
  };

  if (isLoading) {
    return <Loader />;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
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
            src={service.getFilePreview(data?.image1)}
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
