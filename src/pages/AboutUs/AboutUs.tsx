import vision from "../../assets/IconsPng/vision.png";
import mission from "../../assets/IconsPng/mission.png";
import values from "../../assets/IconsPng/values.png";
import img from "../../assets/img/brunette-brown-coat-walks-with-pug.jpg";
import img1 from "../../assets/img/img2.jpg";
import ImageComponent from "@/components/Image/ImageComponent";

const AboutUs = () => {
  return (
    <div className="bg-[#EEA8FF] p-[90px] rounded-3xl -mb-12 flex flex-wrap items-center justify-center pt-12">
      {/* Vision Section */}
      <div className="w-full lg:w-[55%] mb-8 lg:mb-0 pr-4">
        <div className="flex justify-between w-full mb-8">
          <div className="flex items-center gap-3">
            <ImageComponent src={vision} alt="vision icon" className="mr-4" />
            <div className="flex flex-col  text-purple-900">
              <h1 className="font-semibold text-5xl mb-4">Our Vision</h1>
              <p className="text-justify text-xl font-serif">
                At "NAME", we dream of a world where the echoes of happy barks
                and content purrs fill every home. Our vision is to be the
                heartbeat of pet adoption, fostering connections that bring joy,
                companionship, and a forever home to every creature with four
                paws.
              </p>
            </div>
          </div>
        </div>

        {/* Mission Section */}
        <div className="flex justify-between w-full mb-8">
          <div className="flex items-center gap-3">
            <ImageComponent src={mission} alt="mission icon" className="mr-4" />
            <div className="flex flex-col  text-purple-900">
              <h1 className="font-semibold text-5xl mb-4">Our Mission</h1>
              <p className="text-justify text-xl font-serif ">
                "NAME" is on a heartfelt mission to rewrite the stories of
                countless furry companions, guiding them towards a brighter
                chapter filled with love and belonging. We're committed to not
                just facilitating adoptions but also nurturing a community where
                the journey of pet companionship is celebrated and supported
                every step of the way.
              </p>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="flex justify-between w-full">
          <div className="flex items-center gap-3">
            <ImageComponent src={values} alt="values icon" className="mr-4 " />
            <div className="flex flex-col   text-purple-900">
              <h1 className="font-semibold text-5xl mb-4">Our Values</h1>
              <p className="text-justify text-xl font-serif">
                "NAME" values the diversity in every wag, meow, and chirp,
                recognizing the unique charm each pet brings. Our core values
                revolve around inclusivity, compassion, and the belief that
                every pet, regardless of their past, deserves a warm, loving
                embrace. We are dedicated to upholding the principles of
                responsible pet ownership, ensuring that the Four Pows community
                is a sanctuary of unconditional love and lifelong connections...
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Image Section */}
      <div className="hidden lg:block w-[45%] pl-4 ">
        <ImageComponent
          src={img}
          alt="image"
          className="w-full mt-4 mb-4 rounded-full "
        />
        <ImageComponent
          src={img1}
          alt="another image"
          className="w-full rounded-full"
        />
      </div>
    </div>
  );
};

export default AboutUs;
