import vision from "../../assets/img/vision.jpg";
import mission from "../../assets/img/mission.jpg";
import values from "../../assets/img/values.jpg";
import ImageComponent from "@/components/Image/ImageComponent";

const aboutUs = [
  {
    img: vision,
    title: "Our Vision",
    description:
      "We envision a world where the cheerful woofs and joyful tail wags resonate in every household. Our mission is to become the guiding light of dog adoption, nurturing bonds that deliver happiness, companionship, and a loving forever home to every furry friend with us.",
    direction: "left",
  },
  {
    img: mission,
    title: "Our Mission",
    description:
      "We are on a heartfelt mission to rewrite the tales of countless loyal companions, steering them towards a brighter chapter brimming with love and belonging. We are dedicated to not only facilitating dog adoptions but also fostering a community where the journey of canine companionship is honored and bolstered every step of the way.",
    direction: "right",
  },
  {
    img: values,
    title: "Our Values",
    description:
      "We value the diversity in every tail wag, recognizing the unique charm each dog brings with its playful barks and loyal companionship. Our core values revolve around inclusivity, compassion, and the belief that every canine, regardless of their past, deserves a warm, loving embrace. We are dedicated to upholding the principles of responsible dog ownership, ensuring that the community is a sanctuary of unconditional love and lifelong connections.",
    direction: "left",
  },
];

const AboutUs = () => {
  return (
    <div className="px-[90px] pt-10 flex flex-col items-center gap-20">
      {aboutUs.map((item, index) => (
        <AboutCard
          key={index}
          img={item.img}
          title={item.title}
          description={item.description}
          direction={item.direction}
        />
      ))}
    </div>
  );
};

const AboutCard = ({
  img,
  title,
  description,
  direction = "left",
}: {
  img: string;
  title: string;
  description: string;
  direction?: string;
}) => (
  <div
    className={`flex items-center gap-24 ${
      direction === "right" ? "flex-row-reverse" : ""
    }`}
  >
    <ImageComponent
      src={img}
      alt=""
      className=" w-[20rem] h-[20rem] rounded-full object-cover mb-8 "
    />
    <div className="flex flex-col -mt-20">
      <hr className="border-pink border-[2px] w-20 mb-4" />
      <h1 className="font-semibold text-5xl mb-4">{title}</h1>
      <p className="text-justify text-xl leading-snug  font-medium">
        {description}
      </p>
    </div>
  </div>
);

export default AboutUs;
