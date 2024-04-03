import PetCard from "@/components/Card/PetCard";
import hero from "../../assets/img/dog-hero.jpg";
import dog1 from "../../assets/img/doggy1.jpg";
import dog2 from "../../assets/img/4.jpg";
import dog3 from "../../assets/img/doggy2.jpg";
import SearchBar from "@/components/Search/SearchBar";
import ImageComponent from "@/components/Image/ImageComponent";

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
  {
    id: "04",
    img: dog1,
    name: "Charlie",
    age: "1",
    views: "50",
  },
  {
    id: "05",
    img: dog2,
    name: "Cooper",
    age: "2",
    views: "75",
  },
  {
    id: "06",
    img: dog3,
    name: "Bailey",
    age: "3",
    views: "100",
  },
  {
    id: "07",
    img: dog1,
    name: "Lucy",
    age: "2",
    views: "80",
  },
  {
    id: "08",
    img: dog2,
    name: "Max",
    age: "4",
    views: "120",
  },
  {
    id: "09",
    img: dog3,
    name: "Luna",
    age: "1",
    views: "60",
  },
  {
    id: "10",
    img: dog1,
    name: "Rocky",
    age: "3",
    views: "90",
  },
  {
    id: "11",
    img: dog2,
    name: "Bella",
    age: "2",
    views: "70",
  },
  {
    id: "12",
    img: dog3,
    name: "Daisy",
    age: "4",
    views: "110",
  },
  {
    id: "13",
    img: dog1,
    name: "Teddy",
    age: "1",
    views: "55",
  },
  {
    id: "14",
    img: dog2,
    name: "Milo",
    age: "2",
    views: "85",
  },
  {
    id: "15",
    img: dog3,
    name: "Sadie",
    age: "3",
    views: "95",
  },
  {
    id: "16",
    img: dog1,
    name: "Coco",
    age: "4",
    views: "105",
  },
  {
    id: "17",
    img: dog2,
    name: "Bailey",
    age: "2",
    views: "75",
  },
  {
    id: "18",
    img: dog3,
    name: "Lola",
    age: "1",
    views: "65",
  },
  {
    id: "19",
    img: dog1,
    name: "Tucker",
    age: "3",
    views: "95",
  },
  {
    id: "20",
    img: dog2,
    name: "Penny",
    age: "2",
    views: "85",
  },
];

const FindPet = () => {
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
