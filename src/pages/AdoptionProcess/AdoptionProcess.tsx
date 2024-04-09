import CustomButton from "@/components/Buttons/CustomButton";
import ImageComponent from "@/components/Image/ImageComponent";
import { Link } from "react-router-dom";
import hero from "../../assets/img/dogs-removebg-preview.png";
import img1 from "../../assets/img/dog-women.png";
import img2 from "../../assets/img/application.jpg";
import img3 from "../../assets/img/3.jpg";
import img4 from "../../assets/img/4.jpg";

const processes = [
  {
    img: img1,
    number: "01.",
    title: "Find a pet online",
    description:
      "Choose the pet you want to adopt and check the details such as age, sex, breed, and who the pet may live with.",
    button: "Find a pet",
    direction: "left",
  },
  {
    img: img2,
    number: "02.",
    title: "Application Form",
    description:
      "Fill out the application form and contact the center about the pet you'd like to be rehomed and arrange a visit.",
    direction: "right",
  },
  {
    img: img3,
    number: "03.",
    title: "Get to know your chosen one!",
    description:
      "If everyone agrees the pet you've chosen is the right fit, it's time to get to know each other!",
    direction: "left",
  },
  {
    img: img4,
    number: "04.",
    title: "Collect your new pet!",
    description:
      "When everyone is happy, your newest family member will be signed over!",
    direction: "right",
  },
];

function AdoptionProcess() {
  return (
    <div className="flex flex-col gap-16">
      <div className="bg-purple-200 bg-[#eea8ff81] pl-16 rounded-3xl h-fit flex justify-between items-center">
        <div className="flex flex-col gap-32">
          <h1 className="text-5xl leading-normal text-[#000000ce] font-bold">
            Looking to adopt
            <br /> a furry friend?
          </h1>
          <p className="text-3xl">
            You landed in the right place!
            <br /> Check our 'how to adopt' section.
          </p>
        </div>
        <div>
          <ImageComponent
            src={hero}
            className="w-900 h-[500px] w-auto mr-5 ml-20"
            alt="Puppy"
          />
        </div>
      </div>
      <div className="px-16">
        <div className="flex flex-col gap-5">
          <hr className="border-pink border-[2px] w-20" />
          <h2 className="text-4xl mb-16 text-[#000000ce] font-bold">
            Adoption Process
          </h2>
        </div>
        <div className="flex flex-col gap-24">
          {processes.map((item, index) => (
            <ProcessCard
              key={index}
              img={item.img}
              number={item.number}
              title={item.title}
              description={item.description}
              button={item.button}
              direction={item.direction}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

const ProcessCard = ({
  img,
  number,
  title,
  description,
  button,
  direction = "left",
  ...props
}: {
  img: string;
  number: string;
  title: string;
  description: string;
  button?: string;
  direction?: string;
}) => (
  <div
    className={`flex gap-24 ${direction === "right" ? "flex-row-reverse" : ""}`}
    {...props}
  >
    <ImageComponent
      src={img}
      className="w-[20rem] h-[20rem] rounded-full object-cover"
      alt="Puppy"
    />
    <div>
      <h1 className="text-violet text-6xl font-bold mb-5">{number}</h1>
      <h3 className="text-violet text-4xl font-semibold mb-5">{title}</h3>
      {number === "02." ? (
        <p className="text-3xl leading-snug mb-5 font-medium">
          Fill out the{" "}
          <Link
            to="/application-form"
            className="text-purple hover:underline transition-all duration-300 ease-in-out"
          >
            application form
          </Link>{" "}
          and contact the center about the dog you'd like to be rehomed and
          arrange a visit.
        </p>
      ) : (
        <p className="text-3xl leading-snug mb-5 font-medium">{description}</p>
      )}
      {button && (
        <Link to="/find-a-pet">
          <CustomButton
            text={button}
            className="rounded-full text-lg px-10 py-6 bg-violet hover:bg-violet-hover"
          />
        </Link>
      )}
    </div>
  </div>
);

export default AdoptionProcess;
