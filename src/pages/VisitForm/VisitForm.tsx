import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import CustomInput from "@/components/Input/CustomInput";
import CustomSelect from "@/components/Input/CustomSelect";
import CustomTextArea from "@/components/Input/CustomTextArea";
import { VisitFormSchema, VisitFormType } from "@/types/VisitFormSchema";
import { toast } from "react-toastify";
import ImageComponent from "@/components/Image/ImageComponent";
import img from "@/assets/Illustrations/visit-form.svg";
import { useAppSelector } from "@/features/store";
import CustomButton from "@/components/Buttons/CustomButton";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useState } from "react";

const VisitForm: React.FC = () => {
  const user = useAppSelector((state) => state.auth.user);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<VisitFormType>({
    resolver: yupResolver(VisitFormSchema) as any,
    defaultValues: {
      name: user?.name,
      email: user?.email,
    },
  });

  const createVisitBooking = useMutation(api.visitBookings.create);
  const [isPending, setIsPending] = useState(false);

  const submitVisitBooking = async (data: {
    name: string;
    email: string;
    phone: string;
    visitDate: string;
    visitTime: string;
    visitPurpose: string;
  }) => {
    setIsPending(true);
    try {
      await createVisitBooking(data);
      reset();
      toast.success("Form submitted successfully");
    } catch {
      toast.error("Failed to submit form");
    } finally {
      setIsPending(false);
    }
  };

  const onSubmit = (data: VisitFormType) => {
    const submittedData = {
      name: data.name ?? "",
      email: data.email ?? "",
      phone: data.phone ?? "",
      visitDate: data.visitDate?.toISOString().split("T")[0] ?? "",
      visitTime: data.visitTime ?? "",
      visitPurpose: data.visitPurpose ?? "",
    };
    submitVisitBooking(submittedData);
  };

  return (
    <div className="bg-[#F6F5F5] border rounded-3xl p-8 flex gap-8 items-center">
      <div className="flex-1">
        <ImageComponent
          src={img}
          alt="illustration"
          className="h-full w-full"
        />
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="flex-1 space-y-4">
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
        <CustomInput
          label="Phone Number"
          placeholder="Enter your phone number"
          name="phone"
          type="tel"
          register={register}
          errors={errors}
        />
        <CustomInput
          label="Visit Date"
          name="visitDate"
          type="date"
          register={register}
          errors={errors}
        />
        <CustomSelect
          label="Visit Time"
          placeholder="Select a time"
          name="visitTime"
          control={control}
          errors={errors}
          options={[
            { value: "morning", label: "Morning (9am - 12pm)" },
            { value: "afternoon", label: "Afternoon (12pm - 5pm)" },
          ]}
        />
        <CustomTextArea
          label="Visit Purpose"
          placeholder="Enter the purpose of your visit"
          name="visitPurpose"
          register={register}
          errors={errors}
        />
        <CustomButton
          text="Submit"
          isLoading={isPending}
          type="submit"
          className="bg-violet text-white hover:bg-violet-hover text-base"
        />
      </form>
    </div>
  );
};

export default VisitForm;
