import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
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
  location: string;
  breed: string;
  sex: string;
};

const fetchPets = async () => {
  const response = await service.getPets();
  return response.documents.map((item: petsSchemaInterface) => ({
    id: item.$id,
    img: service.getFilePreview(item.image1 as string),
    name: item.name,
    age: item.age,
    location: item.location,
    breed: item.breed,
    sex: item.sex,
    views: "100",
  }));
};

const FindPet = () => {
  const [searchParams] = useSearchParams();
  const [searchValues, setSearchValues] = useState({
    location: searchParams.get("location") || "",
    breed: searchParams.get("breed") || "",
    age: searchParams.get("age") || "",
    sex: searchParams.get("sex") || "",
  });

  const {
    data: pets,
    isLoading: isPetsLoading,
    error: petsError,
  } = useQuery({
    queryKey: ["pets"],
    queryFn: fetchPets,
    refetchOnMount: true,
    refetchOnWindowFocus: true,
  });

  const {
    data: filteredPets,
    isLoading: isFilteredPetsLoading,
    error: filteredPetsError,
  } = useQuery({
    queryKey: ["filteredPets", searchValues],
    queryFn: () => service.getFilteredPets(searchValues),
    enabled: Boolean(
      searchValues.location ||
        searchValues.breed ||
        searchValues.age ||
        searchValues.sex
    ),
  });

  useEffect(() => {
    const urlSearchValues = {
      location: searchParams.get("location") || "",
      breed: searchParams.get("breed") || "",
      age: searchParams.get("age") || "",
      sex: searchParams.get("sex") || "",
    };
    setSearchValues(urlSearchValues);
  }, [searchParams]);

  const handleSearch = (searchValues: {
    location?: string;
    breed?: string;
    age?: string;
    sex?: string;
  }) => {
    const sanitizedSearchValues = {
      location: searchValues.location || "",
      breed: searchValues.breed || "",
      age: searchValues.age || "",
      sex: searchValues.sex || "",
    };
    setSearchValues(sanitizedSearchValues);
  };

  const petsToDisplay =
    searchValues.location ||
    searchValues.breed ||
    searchValues.age ||
    searchValues.sex
      ? filteredPets
      : pets;

  return (
    <div className="flex flex-col gap-24">
      <div className="w-full h-[400px] relative">
        <ImageComponent
          src={hero}
          alt="Dog Smiling"
          className="w-full h-full object-cover rounded-3xl"
        />
        <div className="absolute inset-0 bg-pink opacity-50 rounded-3xl"></div>
        <SearchBar
          onSearch={handleSearch}
          values={searchValues}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 translate-y-[10rem] z-10"
        />
      </div>
      {isPetsLoading || isFilteredPetsLoading ? (
        <Loader className="!w-full !h-96" />
      ) : petsError || filteredPetsError ? (
        <h1 className="text-violet text-2xl font-semibold text-center mx-10">
          Error fetching pets
        </h1>
      ) : petsToDisplay?.length === 0 ? (
        <h1 className="text-violet text-2xl font-semibold text-center mx-10">
          No pets found
        </h1>
      ) : (
        <div className="flex flex-col gap-10">
          <h1 className="text-violet text-right text-2xl font-semibold px-12">
            {petsToDisplay?.length} pets available
          </h1>
          <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-y-20 justify-items-center">
            {petsToDisplay?.map((pet: petType) => (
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
      )}
    </div>
  );
};

export default FindPet;
