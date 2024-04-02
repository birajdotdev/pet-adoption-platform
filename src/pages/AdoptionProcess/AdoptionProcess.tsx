import CustomButton from "@/components/Buttons/CustomButton";
import { Link } from "react-router-dom";

const processes = [
  {
    img: "src/assets/image/puppy.jpg",
    number: "01.",
    title: "Find a dog or a puppy online",
    description:
      " Choose the dog you want to adopt and check the details such as age, sex, breed, and who the dog may live with.",
    button: "Find a pet",
    direction: "left",
  },
  {
    img: "src/assets/image/application.jpg",
    number: "02.",
    title: " Application Form",
    description:
      "  Fill out the application form and contact the center about the dog you'd like to be rehomed and arrange a visit.",
    direction: "right",
  },
  {
    img: "src/assets/image/3.jpg",
    number: "03.",
    title: " Get to know your chosen one!",
    description:
      "    If everyone agrees the dog you've chosen is the right fit, it's time to get to know each other!",
    direction: "left",
  },
  {
    img: "src/assets/image/4.jpg",
    number: "04.",
    title: " Collect your new dog",
    description:
      "  When everyone is happy, your newest family member will be signed over!",
    direction: "right",
  },
];

function AdoptionProcess() {
  return (
    <div>
      <div className="bg-purple-200 p-20 rounded-2xl h-fit flex items-center">
        <div className="flex flex-col gap-32">
          <h1 className="text-6xl text-purple-900 font-bold">
            Looking to adopt
            <br /> a furry friend?
          </h1>
          <p className="text-4xl font-serif">
            You landed in the right place!
            <br /> Check our 'how to adopt' section.
          </p>
        </div>
        <div>
          <img
            src="src/assets/image/dogs-removebg-preview.png"
            className="w-900 h-80 mr-5 ml-20"
            alt="Puppy"
          />
        </div>
      </div>

      <div className="py-10">
        <h2 className="text-5xl text-purple-900 mb-10 font-bold">
          Adoption Process
        </h2>
      </div>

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
    className={`flex gap-24 mb-20 ${
      direction === "right" ? "flex-row-reverse" : ""
    }`}
    {...props}
  >
    <img
      src={img}
      className="w-72 h-72 rounded-full object-cover"
      alt="Puppy"
    />
    <div>
      <h1 className="text-purple-900 text-5xl font-black mb-5">{number}</h1>
      <h3 className="text-purple-900 text-4xl font-bold mb-5">{title}</h3>
      <p className="text-3xl mb-5 text-justify">{description}</p>
      {button && (
        <Link to="/find-a-pet">
          <CustomButton
            text={button}
            className="rounded-full px-8 bg-purple-900 hover:bg-purple-700"
          />
        </Link>
      )}
    </div>
  </div>
);

export default AdoptionProcess;
