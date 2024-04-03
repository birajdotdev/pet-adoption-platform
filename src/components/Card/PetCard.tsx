import { Link } from "react-router-dom";
import { Card, CardDescription, CardTitle } from "../ui/card";
import { EyeIcon } from "lucide-react";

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
    <Link to={`/pet-details/:${id}`} className="w-fit">
      <Card
        style={{ backgroundImage: `url(${img})` }}
        className="w-[300px] h-[400px] bg-cover bg-center bg-no-repeat flex flex-col hover:shadow-md rounded-3xl overflow-hidden"
      >
        <div className="flex-1"></div>
        <div
          style={{ borderRadius: "50% 50% 0% 0% / 40% 40% 0% 0% " }}
          className="p-4 flex flex-col gap-3 items-center bg-white rounded-t-3xl"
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
