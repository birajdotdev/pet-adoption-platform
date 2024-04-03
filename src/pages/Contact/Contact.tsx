import ImageComponent from "@/components/Image/ImageComponent";
import contactimg from "../../assets/img/contact.png";

const Contact = () => {
  return (
    <div className="bg-gray-100 rounded-3xl p-[30px] pt-14 flex gap-20 mt-10">
      <div className="w-[40%]">
        <ImageComponent src={contactimg} alt="contactimg" />
      </div>
      <div className="w-[60%] ">
        <h1 className="text-3xl">
          Please use the form below to get in touch with us. Let us know what
          your inquiry is, and we will get back to you as soon as possible.
        </h1>
        <div className="flex flex-col gap-4 mt-10">
          <input
            type="text"
            placeholder="Name"
            className="h-16 w-[60%] rounded-3xl pl-6 text-xl border border-black"
          />
          <input
            type="email"
            placeholder="Email"
            className="h-16 w-[60%] rounded-3xl pl-6 text-xl border border-black"
          />
          <textarea
            placeholder="Message"
            className="h-40 w-[60%] rounded-3xl pl-6 pt-4 text-xl resize-none border border-black"
          ></textarea>
          <button className="bg-purple-900 hover:bg-purple-950 p-1 h-11 w-48 rounded-full text-white ">
            Send a message
          </button>
        </div>
      </div>
     </div>
  );
};

export default Contact;
