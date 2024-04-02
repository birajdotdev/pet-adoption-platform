import PetCard from "@/components/Card/PetCard";
import hero from "../../assets/img/dog-hero.jpg";
import dog1 from "../../assets/img/doggy1.jpg";
import dog2 from "../../assets/img/4.jpg";
import dog3 from "../../assets/img/doggy2.jpg";
import SearchBar from "@/components/Search/SearchBar";

const pets = [
  {
    id: "01",
    img: dog1,
    name: "Doggy",
    age: "2",
    views: "100",
  },
  {
    id: "02",
    img: dog2,
    name: "Buddy",
    age: "3",
    views: "150",
  },
  {
    id: "03",
    img: dog3,
    name: "Max",
    age: "4",
    views: "200",
  },
];

const FindPet = () => {
  return (
    <div className="flex flex-col gap-24">
      <div className="w-full h-[400px] relative">
        <img
          src={hero}
          alt="Dog Smiling"
          className="w-full h-full object-cover rounded-3xl"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-pink opacity-50 rounded-3xl"></div>
        <SearchBar className="absolute top-1/2 left-1/2 transform -translate-x-1/2 translate-y-[10rem] z-10" />
      </div>
      <div className="flex flex-col gap-10">
        <h1 className="text-violet text-right text-2xl font-semibold px-12">
          {pets.length} pets available
        </h1>
        <div className="grid grid-cols-3 gap-y-20 justify-items-center">
          {pets.map((pet) => (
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
