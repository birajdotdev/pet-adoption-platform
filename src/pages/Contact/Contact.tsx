import ImageComponent from "@/components/Image/ImageComponent";
import contactimg from "../../assets/img/contact.png";
import CustomButton from "@/components/Buttons/CustomButton";

const Contact = () => {
  return (
    <div className="bg-[#F6F5F5] rounded-3xl p-[30px] pt-14 flex items-center gap-20 mt-10">
      <div className="w-[40%]">
        <ImageComponent src={contactimg} alt="contactimg" />
      </div>
      <div className="w-[60%] ">
        <p className=" font-extralight text-3xl text-gray-500">
          Please use the form below to get in touch with us. Let us know what
          your inquiry is, and we will get back to you as soon as possible.
        </p>
        <div className="flex flex-col gap-4 mt-10">
          <input
            type="text"
            placeholder="Name"
            className="h-16  rounded-3xl pl-6 text-xl border border-black"
          />
          <input
            type="email"
            placeholder="Email"
            className="h-16  rounded-3xl pl-6 text-xl border border-black"
          />
          <textarea
            placeholder="Message"
            className="h-40  rounded-3xl pl-6 pt-4 text-xl resize-none border border-black"
          ></textarea>
          <CustomButton
            text="Send a Message"
            className="w-fit bg-violet hover:bg-violet-hover rounded-full font-2xl"
          />
        </div>
      </div>
    </div>
  );
};

export default Contact;
