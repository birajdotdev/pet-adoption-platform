import PetCard from "@/components/Card/PetCard";
import hero from "../../assets/Image/dog-hero.jpg";
import dog from "../../assets/img/doggy1.jpg";

const pets = [
  {
    id: "01",
    img: dog,
    name: "Doggy",
    description: "A cute doggy",
  },
  {
    id: "02",
    img: dog,
    name: "Puppy",
    description: "An adorable puppy",
  },
  {
    id: "03",
    img: dog,
    name: "Buddy",
    description: "A friendly companion",
  },
  {
    id: "04",
    img: dog,
    name: "Max",
    description: "A playful dog",
  },
  {
    id: "05",
    img: dog,
    name: "Charlie",
    description: "A loyal friend",
  },
  {
    id: "06",
    img: dog,
    name: "Lucy",
    description: "A sweet and gentle dog",
  },
  {
    id: "07",
    img: dog,
    name: "Rocky",
    description: "A strong and energetic dog",
  },
  {
    id: "08",
    img: dog,
    name: "Daisy",
    description: "A cheerful and happy dog",
  },
  {
    id: "09",
    img: dog,
    name: "Bailey",
    description: "A playful and mischievous dog",
  },
  {
    id: "10",
    img: dog,
    name: "Milo",
    description: "A cute and cuddly dog",
  },
  {
    id: "11",
    img: dog,
    name: "Luna",
    description: "A graceful and elegant dog",
  },
  {
    id: "12",
    img: dog,
    name: "Cooper",
    description: "A friendly and outgoing dog",
  },
  {
    id: "13",
    img: dog,
    name: "Sadie",
    description: "A loving and loyal dog",
  },
  {
    id: "14",
    img: dog,
    name: "Tucker",
    description: "A smart and active dog",
  },
  {
    id: "15",
    img: dog,
    name: "Molly",
    description: "A gentle and affectionate dog",
  },
  {
    id: "16",
    img: dog,
    name: "Bear",
    description: "A strong and protective dog",
  },
  {
    id: "17",
    img: dog,
    name: "Lola",
    description: "A playful and energetic dog",
  },
  {
    id: "18",
    img: dog,
    name: "Bentley",
    description: "A stylish and sophisticated dog",
  },
  {
    id: "19",
    img: dog,
    name: "Coco",
    description: "A cute and charming dog",
  },
  {
    id: "20",
    img: dog,
    name: "Ruby",
    description: "A vibrant and lively dog",
  },
];

const FindPet = () => {
  return (
    <div className="flex flex-col gap-10">
      <div className="w-full h-[500px] overflow-hidden rounded-2xl relative">
        <img
          src={hero}
          alt="Dog Smiling"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-pink opacity-50"></div>
      </div>
      <div className="grid grid-cols-4 gap-10">
        {pets.map((pet) => (
          <PetCard
            key={pet.id}
            id={pet.id}
            img={pet.img}
            name={pet.name}
            description={pet.description}
          />
        ))}
      </div>
    </div>
  );
};

export default FindPet;
