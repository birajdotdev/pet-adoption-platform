import React from "react";
import ImageComponent from "../Image/ImageComponent";

interface BannerProps {
  image: string;
  title: string;
  description: string;
}

const Banner: React.FC<BannerProps> = ({ title, image, description }) => {
  return (
    <div className="bg-purple-200 bg-[#eea8ff81] pl-16 rounded-3xl h-fit flex md:flex-row flex-col justify-between items-center">
      <div className="flex flex-col gap-32 flex-1">
        <h1 className="text-5xl leading-normal text-[#000000ce] font-bold">
          {title}
        </h1>
        <p className="text-3xl">{description}</p>
      </div>
      <div className="flex-1 flex justify-end ml-10">
        <ImageComponent
          src={image}
          className="w-900 h-[500px] w-auto object-contain"
          alt="Puppy"
        />
      </div>
    </div>
  );
};

export default Banner;
