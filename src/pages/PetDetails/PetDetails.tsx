import dogicon from "../../assets/img/dogicon.png"; // Import the dog icon img
import locationIcon from "../../assets/img/location.png";
import birthdayIcon from "../../assets/img/birthday.png";
import homeIcon from "../../assets/img/home.png";
import dogSexIcon from "../../assets/img/dogsex.png";
import pawIcon from "../../assets/img/paw.png";
import st from "../../assets/img/st.jpg";
import steating from "../../assets/img/st eating.jpg";
import { Link } from "react-router-dom";
import CustomButton from "@/components/Buttons/CustomButton";
import LoveIcon from "@/assets/Icons/LoveIcon";

const PetDetails = () => {
  return (
    <div>
      <div className=" bg-pink rounded-2xl mt-5">
        <div className="bg-pink p-8">
          <div className="text-black text-5xl font-bold mb-16 mt-9 text-center">
            <p>About Roger</p>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <PetDetailCard
              icon={dogicon}
              title="Breed"
              description="Golden Retriever"
            />
            <PetDetailCard icon={dogSexIcon} title="Sex" description="Male" />
            <PetDetailCard
              icon={locationIcon}
              title="Location"
              description="London"
            />
            <PetDetailCard
              icon={homeIcon}
              title="May Live With"
              description="Roger likes children and is good friends with cats."
            />
            <PetDetailCard
              icon={pawIcon}
              title="Reference ID"
              description="118430"
            />
            <PetDetailCard
              icon={birthdayIcon}
              title="Birthday"
              description="Roger's Birthday: 5 years old"
            />
          </div>
        </div>
        <div className="flex justify-center mt-4 px-6 gap-5">
          <div className="w-1/2">
            <img src={st} alt="Roger" className="rounded-xl w-full" />
          </div>
          <div className="w-1/2">
            <img src={steating} alt="Roger" className="rounded-xl w-full" />
          </div>
        </div>
        <div className="bg-[#F6F5F5]">
          <div className="text-center mt-12 mb-8 py-8 px-16">
            <p className="text-black font-bold font-sans text-6xl text-justify leading-normal">
              Could you be Roger’s
              <br />
              perfect match?
            </p>
          </div>
          <div className="flex py-9 gap-8 px-16">
            <div className="w-1/2">
              <p className="text-black text-justify text-4xl py-8">
                Dog are the best friends <br />
                everyone whishes to have. The <br />
                whole process of adopting can <br />
                see difficult or overwhelming but we are here to help.
              </p>
            </div>
            <div className="flex justify-center mt-1 w-1/2 flex-col gap-6">
              <Link to="/path-me">
                <CustomButton text="Book a visit" className="bg-lightBlue hover:bg-lightBlue-hover py-8 w-[500px] text-lg text-black mx-14 rounded-full"/>
              </Link>
              <Link to="/path-me">
                <CustomButton text="Enquire about rogur" className="py-8 w-[500px] text-lg text-black mx-14 rounded-full border-black border" variant="outline"/>
              </Link>
              <Link to="/path-me">
                <CustomButton text="Add to favourties" className="bg-violet hover:bg-violet-hover py-8 max-w-[500px] text-lg text-white mx-14 rounded-full" icon={<LoveIcon/>} />
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className=" flex-col text-center mt-6 pt-14 px-14 pb-9 bg-pink rounded-xl gap-8">
        <div>
          <p className="text-black font-bold text-justify text-6xl leading-normal">
            Check out our ‘How to Adopt’ <br />
            section for more details!
            <br />
            <a
              href="/how-to-adopt"
              className="text-purple underline hover:text-violet text-2xl px-1 "
            >
             How it works 
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

const PetDetailCard = ({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) => (
  <div className="mb-8 bg-[#e0a1f2] rounded-xl flex gap-4">
    <div className="px-4 py-4">
      <img src={icon} alt={title} className="w-14 h-14 mr-2 mt-3 inline" />
    </div>
    <div className="py-8">
      <p className="text-black font-bold text-3xl">{title}</p>
      <p className="text-black text-xl font-bold">{description}</p>
    </div>
  </div>
);

export default PetDetails;
