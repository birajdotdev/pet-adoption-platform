import vision from "../../assets/img/vision.jpg";
import mission from "../../assets/img/mission.jpg";
import values from "../../assets/img/values.jpg";
import ImageComponent from "@/components/Image/ImageComponent";

const AboutUs = () => {
  return (
    <div className="p-[90px] rounded-3xl -mb-12 flex flex-col items-center justify-center pt-12">
      {/* Vision Section */}
      <div className=" flex  items-center mb-8">
        <div className=" w-1/2">
          <ImageComponent
            src={vision}
            alt="vision image"
            className=" w-[20rem] h-[20rem] rounded-full object-cover mb-8 "
          />
        </div>

        <div className="flex  text-center w-1/2 text-purple-900 flex-col -mt-20">
          <hr className="border-pink border-[2px] w-20 my-8 " />

          <h1 className="font-semibold text-5xl mb-4 text-justify">
            Our Vision
          </h1>
          <p className="text-justify text-xl leading-snug  font-medium">
            We envision a world where the cheerful woofs and joyful tail wags
            resonate in every household. Our mission is to become the guiding
            light of dog adoption, nurturing bonds that deliver happiness,
            companionship, and a loving forever home to every furry friend with
            us.
          </p>
        </div>
      </div>

      {/* Mission Section */}
      <div className=" flex  items-center mb-8 flex-row-reverse ">
        <div className="w-1/2">
          <ImageComponent
            src={mission}
            alt="mission image"
            className="w-[20rem] h-[20rem] rounded-full object-cover mb-8 ml-44"
          />
        </div>
        <div className="flex  text-center text-purple-900 flex-col w-1/2">
          <hr className="border-pink border-[2px] w-20 my-8 " />
          <h1 className="font-semibold text-5xl mb-4 text-justify">
            Our Mission
          </h1>
          <p className="text-justify leading-snug  font-medium text-xl">
            We are on a heartfelt mission to rewrite the tales of countless
            loyal companions, steering them towards a brighter chapter brimming
            with love and belonging. We are dedicated to not only facilitating
            dog adoptions but also fostering a community where the journey of
            canine companionship is honored and bolstered every step of the way.
          </p>
        </div>
      </div>

      {/* Values Section */}
      <div className="flex  items-center mb-8">
        <div className="w-1/2">
          <ImageComponent
            src={values}
            alt=" values image"
            className="w-[20rem] h-[20rem] rounded-full object-cover mb-8"
          />
        </div>
        <div className="flex  text-center text-purple-900 flex-col w-1/2">
          <hr className="border-pink border-[2px] w-20 my-8 " />
          <h1 className="font-semibold text-5xl mb-4 text-justify">
            Our Values
          </h1>
          <p className="text-justify leading-snug  font-medium text-xl">
            We value the diversity in every tail wag, recognizing the unique
            charm each dog brings with its playful barks and loyal
            companionship. Our core values revolve around inclusivity,
            compassion, and the belief that every canine, regardless of their
            past, deserves a warm, loving embrace. We are dedicated to upholding
            the principles of responsible dog ownership, ensuring that the
            community is a sanctuary of unconditional love and lifelong
            connections.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
