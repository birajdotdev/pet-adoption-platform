import { Link, useParams } from "react-router-dom";
import CustomButton from "@/components/Buttons/CustomButton";
import LoveIcon from "@/assets/Icons/LoveIcon";
import { ReactNode } from "react";
import DogIcon from "@/assets/Icons/DogIcon";
import SexIcon from "@/assets/Icons/SexIcon";
import LocationIcon from "@/assets/Icons/LocationIcon";
import HealthIcon from "@/assets/Icons/HealthIcon";
import PawIcon from "@/assets/Icons/PawIcon";
import BirthdayIcon from "@/assets/Icons/BirthdayIcon";
import CustomLink from "@/components/Link/CustomLink";
import ImageComponent from "@/components/Image/ImageComponent";
import { useQuery } from "convex/react";
import Loader from "@/components/Loader/Loader";
import { api } from "@/convex/_generated/api";
import { SignInButton, useAuth } from "@clerk/react";

const PetDetails = () => {
  const { id } = useParams();
  const { isSignedIn } = useAuth();

  const pet = useQuery(api.pets.get, id ? { id: id as any } : "skip");

  const petDetails = [
    {
      icon: <DogIcon />,
      title: "Breed",
      description: pet?.breed,
    },
    {
      icon: <SexIcon />,
      title: "Sex",
      description: pet?.sex,
    },
    {
      icon: <LocationIcon />,
      title: "Location",
      description: pet?.location,
    },
    {
      icon: <HealthIcon />,
      title: "Health",
      description: pet?.health,
    },
    {
      icon: <PawIcon />,
      title: "Reference ID",
      description: id,
    },
    {
      icon: <BirthdayIcon />,
      title: "Age",
      description: `${pet?.age} years old`,
    },
  ];

  if (pet === undefined) return <Loader />;
  if (pet === null) return <h1>Pet not found</h1>;

  const visitPath = "/visit-form";
  const enquiryPath = `/enquiry-form/${id}`;

  return (
    <div>
      <div className="rounded-3xl overflow-hidden relative">
        <div className="bg-pink px-8 pt-16 pb-72">
          <div className="text-black text-5xl font-bold mb-16 text-center">
            <p>About {pet?.name}</p>
          </div>
          <div className="grid grid-cols-2 gap-x-10 gap-y-8">
            {petDetails.map((pet, index) => (
              <PetDetailCard
                key={index}
                icon={pet.icon}
                title={pet.title}
                description={pet.description}
              />
            ))}
          </div>
        </div>
        <div className="flex justify-center px-10 h-[360px] w-full gap-10 absolute top-[43rem]">
          <div className="flex-1">
            <ImageComponent
              src={pet?.image1Url}
              alt={pet?.name}
              className="rounded-3xl w-full h-full object-cover"
            />
          </div>
          <div className="flex-1">
            <ImageComponent
              src={pet?.image2Url}
              alt={pet?.name}
              className="rounded-3xl w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="bg-[#F6F5F5] pt-72 px-10 pb-10">
          <div className="flex flex-col gap-5 px-16">
            <hr className="border-pink border-[2px] w-20" />
            <h2 className="text-4xl leading-snug mb-8 text-[#000000ce] font-bold">
              Could you be {pet?.name}’s
              <br />
              perfect match?
            </h2>
          </div>
          <div className="flex items-center py-9 gap-10 px-16 rounded-3xl shadow-md border">
            <p className="text-black text-3xl py-8 w-1/2">
              Dogs are the best friends everyone whishes to have. The whole
              process of adopting can see difficult or overwhelming but we are
              here to help.
            </p>
            <div className="flex flex-col gap-5 w-1/2">
              {isSignedIn ? (
                <Link to={visitPath}>
                  <CustomButton
                    text="Book a visit"
                    className="bg-lightBlue hover:bg-lightBlue-hover py-8 w-full text-lg text-black rounded-full"
                  />
                </Link>
              ) : (
                <SignInButton
                  mode="modal"
                  fallbackRedirectUrl={visitPath}
                  signUpFallbackRedirectUrl={visitPath}
                  forceRedirectUrl={visitPath}
                  signUpForceRedirectUrl={visitPath}
                >
                  <CustomButton
                    text="Book a visit"
                    className="bg-lightBlue hover:bg-lightBlue-hover py-8 w-full text-lg text-black rounded-full"
                  />
                </SignInButton>
              )}
              {isSignedIn ? (
                <Link to={enquiryPath}>
                  <CustomButton
                    text={`Enquire about ${pet?.name}`}
                    className="py-8 w-full text-lg text-black rounded-full border-black border"
                    variant="outline"
                  />
                </Link>
              ) : (
                <SignInButton
                  mode="modal"
                  fallbackRedirectUrl={enquiryPath}
                  signUpFallbackRedirectUrl={enquiryPath}
                  forceRedirectUrl={enquiryPath}
                  signUpForceRedirectUrl={enquiryPath}
                >
                  <CustomButton
                    text={`Enquire about ${pet?.name}`}
                    className="py-8 w-full text-lg text-black rounded-full border-black border"
                    variant="outline"
                  />
                </SignInButton>
              )}
              <CustomButton
                text="Add to favourties"
                className="bg-violet hover:bg-violet-hover justify-start py-8 text-lg !gap-[100px] text-white rounded-full"
                icon={<LoveIcon height="50" width="50" />}
              />
            </div>
          </div>
          <div className="flex flex-col gap-6 shadow-md mt-14 pt-14 px-14 pb-9 bg-[#eea8ff81] rounded-3xl">
            <p className="text-[#000000ce] font-bold text-justify text-[2.5rem] leading-snug">
              Check out our ‘How to Adopt’ <br />
              section for more details!
            </p>
            <CustomLink text="How it works >" to="/adoption-process" />
          </div>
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
  icon: ReactNode;
  title: string;
  description: string;
}) => (
  <div className="bg-[#e0a1f2] rounded-3xl flex px-5 py-4 items-center gap-5">
    {icon}
    <div className="flex flex-col gap-3">
      <p className="text-black font-semibold text-3xl">{title}</p>
      <p className="text-black text-2xl font-medium">{description}</p>
    </div>
  </div>
);

export default PetDetails;
