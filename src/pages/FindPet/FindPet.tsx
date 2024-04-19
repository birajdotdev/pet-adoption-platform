import PetCard from "@/components/Card/PetCard";
import hero from "../../assets/img/dog-hero.jpg";
import SearchBar from "@/components/Search/SearchBar";
import ImageComponent from "@/components/Image/ImageComponent";
import service from "@/appwrite/config";
import { petsSchemaInterface } from "@/types/FormSchema/modelSchema/petsSchema";
import { useQuery } from "@tanstack/react-query";
import Loader from "@/components/Loader/Loader";

type petType = {
  id: string;
  img: string;
  name: string;
  age: string;
  views: string;
};

const fetchPets = async () => {
  const response = await service.getPets();
  return response.documents.map((item: petsSchemaInterface) => ({
    id: item.$id,
    img: service.getFilePreview(item.image1 as string),
    name: item.name,
    age: item.age,
    views: "100",
  }));
};

const FindPet = () => {
  const {
    data: pets,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["pets"],
    queryFn: fetchPets,
    refetchOnMount: true,
    refetchOnWindowFocus: true,
  });

  if (isLoading) return <Loader />;
  if (error) return <h1>Error</h1>;

  return (
    <div className="flex flex-col gap-24">
      <div className="w-full h-[400px] relative">
        <ImageComponent
          src={hero}
          alt="Dog Smiling"
          className="w-full h-full object-cover rounded-3xl"
        />
        <div className="absolute inset-0 bg-pink opacity-50 rounded-3xl"></div>
        <SearchBar className="absolute top-1/2 left-1/2 transform -translate-x-1/2 translate-y-[10rem] z-10" />
      </div>
      <div className="flex flex-col gap-10">
        <h1 className="text-violet text-right text-2xl font-semibold px-12">
          {pets.length} pets available
        </h1>
        <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-y-20 justify-items-center">
          {pets?.map((pet: petType) => (
            <PetCard
              key={pet.id}
              id={pet.id}
              img={pet.img}
              name={pet.name}
              age={pet.age}
              views={pet.views}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FindPet;
