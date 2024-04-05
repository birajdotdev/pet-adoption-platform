import ImageComponent from "@/components/Image/ImageComponent";
import contact from "../../assets/Illustrations/contact.png";
import CustomButton from "@/components/Buttons/CustomButton";

const Contact = () => {
  return (
    <div className="bg-[#F6F5F5] border rounded-3xl pr-14 flex items-center overflow-hidden">
      <div className="w-1/2">
        <ImageComponent
          src={contact}
          alt="contactimg"
          className="w-full h-[600px]"
        />
      </div>
      <div className="w-1/2 flex flex-col gap-6">
        <p className=" font-extralight text-2xl text-gray-500">
          Please use the form below to get in touch with us. Let us know what
          your inquiry is, and we will get back to you as soon as possible.
        </p>
        <div className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Name"
            className="h-16  rounded-3xl pl-6 text-xl border outline-none "
          />
          <input
            type="email"
            placeholder="Email"
            className="h-16  rounded-3xl pl-6 text-xl border outline-none"
          />
          <textarea
            placeholder="Message"
            className="h-40  rounded-3xl pl-6 pt-4 text-xl resize-none border outline-none"
          ></textarea>
        </div>
        <CustomButton
          text="Send a Message"
          className="w-fit bg-violet hover:bg-violet-hover rounded-full text-xl font-normal px-6 py-6"
        />
      </div>
    </div>
  );
};

export default Contact;
