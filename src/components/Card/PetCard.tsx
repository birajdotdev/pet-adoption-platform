import { Link } from "react-router-dom";
import { Card, CardDescription, CardTitle } from "../ui/card";
import { EyeIcon } from "lucide-react";
import ImageComponent from "../Image/ImageComponent";

const PetCard = ({
  id,
  img,
  name,
  age = "-",
  views = "-",
}: {
  id: string;
  img: string;
  name: string;
  age: string;
  views: string;
}) => {
  return (
    <Link to={`/pet-details/${id}`} className="w-fit">
      <Card className="w-[300px] h-[400px] flex flex-col hover:shadow-md rounded-3xl overflow-hidden relative">
        <div className="flex-1">
          <ImageComponent
            src={img}
            alt={name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
        <div
          style={{ borderRadius: "50% 50% 0% 0% / 40% 40% 0% 0% " }}
          className="p-4 flex flex-col gap-3 items-center bg-white rounded-t-3xl absolute bottom-0 w-full"
        >
          <CardTitle className="text-2xl font-bold">{name}</CardTitle>
          <CardDescription className="flex gap-8 text-black font-semibold">
            <div>{age} years</div>
            <div className="flex items-center gap-1">
              <EyeIcon size={18} strokeWidth="2.5" />
              <span>{views} views</span>
            </div>
          </CardDescription>
        </div>
      </Card>
    </Link>
  );
};

export default PetCard;
