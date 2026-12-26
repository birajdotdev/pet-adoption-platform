import ImageComponent from "@/components/Image/ImageComponent";
import contact from "../../assets/Illustrations/contact.png";
import CustomButton from "@/components/Buttons/CustomButton";
import CustomInput from "@/components/Input/CustomInput";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import ContactUsFormSchema, {
  ContactUsFormSchemaInterface,
} from "@/types/ContactUsFormSchema";
import CustomTextArea from "@/components/Input/CustomTextArea";
import { toast } from "react-toastify";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useState } from "react";

const Contact = () => {
  const {
    handleSubmit,
    register,
    formState: { errors },
    reset,
  } = useForm<ContactUsFormSchemaInterface>({
    resolver: yupResolver(ContactUsFormSchema) as any,
  });

  const createContact = useMutation(api.contacts.create);
  const [isPending, setIsPending] = useState(false);

  const submitHandler = async (data: ContactUsFormSchemaInterface) => {
    setIsPending(true);
    try {
      await createContact({
        name: data.name,
        email: data.email,
        message: data.message,
      });
      toast.success("Message sent successfully");
      reset();
    } catch (error) {
      toast.error("Failed to send message");
      console.error(error);
    } finally {
      setIsPending(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(submitHandler)}
      className="bg-[#F6F5F5] border rounded-3xl pr-14 flex items-center overflow-hidden"
    >
      <div className="w-1/2">
        <ImageComponent
          src={contact}
          alt="contacting"
          className="w-full h-[600px]"
        />
      </div>
      <div className="w-1/2 flex flex-col gap-6 py-6">
        <p className=" font-extralight text-2xl text-gray-500">
          Please use the form below to get in touch with us. Let us know what
          your inquiry is, and we will get back to you as soon as possible.
        </p>
        <div className="flex flex-col gap-4">
          <CustomInput
            type="text"
            placeholder="Name"
            className="h-16 bg-white overflow-hidden rounded-3xl px-3 text-xl! border outline-hidden "
            name="name"
            register={register}
            errors={errors}
          />
          <CustomInput
            type="email"
            placeholder="Email"
            className="h-16 bg-white overflow-hidden rounded-3xl px-3 text-xl! border outline-hidden "
            name="email"
            register={register}
            errors={errors}
          />
          <CustomTextArea
            placeholder="Message"
            className="h-40  rounded-3xl pl-6 pt-4 text-xl! resize-none border outline-hidden"
            name="message"
            register={register}
            errors={errors}
          />
        </div>
        <CustomButton
          type="submit"
          text="Send a Message"
          isLoading={isPending}
          className="w-full max-w-52 bg-violet hover:bg-violet-hover rounded-full text-xl font-normal px-6 py-6"
        />
      </div>
    </form>
  );
};

export default Contact;
