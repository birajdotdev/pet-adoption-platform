import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import PetCard from "@/components/Card/PetCard";
import hero from "../../assets/img/dog-hero.jpg";
import SearchBar from "@/components/Search/SearchBar";
import ImageComponent from "@/components/Image/ImageComponent";
import { useQuery } from "convex/react";
import Loader from "@/components/Loader/Loader";
import { api } from "@/convex/_generated/api";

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

const FindPet = () => {
  const [searchParams] = useSearchParams();
  const [searchValues, setSearchValues] = useState({
    location: searchParams.get("location") || "",
    breed: searchParams.get("breed") || "",
    age: searchParams.get("age") || "",
    sex: searchParams.get("sex") || "",
  });

  const isFiltering = Boolean(
    searchValues.location ||
      searchValues.breed ||
      searchValues.age ||
      searchValues.sex
  );
  const pets = useQuery(api.pets.list);
  const filteredPets = useQuery(
    api.pets.search,
    isFiltering ? searchValues : "skip"
  );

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

  const petsToDisplay = isFiltering ? filteredPets : pets;
  const isLoading = petsToDisplay === undefined;
  const mappedPets = petsToDisplay?.map((pet: any) => ({
    id: pet.id,
    img: pet.image1Url,
    name: pet.name,
    age: pet.age,
    location: pet.location,
    breed: pet.breed,
    sex: pet.sex,
    views: "100",
  }));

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
      {isLoading ? (
        <Loader className="!w-full !h-96" />
      ) : mappedPets?.length === 0 ? (
        <h1 className="text-violet text-2xl font-semibold text-center mx-10">
          No pets found
        </h1>
      ) : (
        <div className="flex flex-col gap-10">
          <h1 className="text-violet text-right text-2xl font-semibold px-12">
            {mappedPets?.length} pets available
          </h1>
          <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-y-20 justify-items-center">
            {mappedPets?.map((pet: petType) => (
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
