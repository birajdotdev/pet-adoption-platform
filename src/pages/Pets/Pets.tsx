import { DataTable } from "./DataTable";
import { PetType, columns } from "./columns";

const petData: PetType[] = [
  {
    id: "1",
    img: "https://images.unsplash.com/photo-1551316679-9c6ae9dec224",
    name: "Buddy",
    breed: "Golden Retriever",
    sex: "Male",
    location: "New York, NY",
    health: "Healthy",
    age: "2",
  },
  {
    id: "2",
    img: "https://images.unsplash.com/photo-1551316679-9c6ae9dec224",
    name: "Max",
    breed: "Labrador Retriever",
    sex: "Male",
    location: "Los Angeles, CA",
    health: "Healthy",
    age: "3",
  },
  {
    id: "3",
    img: "https://images.unsplash.com/photo-1551316679-9c6ae9dec224",
    name: "Bella",
    breed: "German Shepherd",
    sex: "Female",
    location: "Chicago, IL",
    health: "Healthy",
    age: "4",
  },
  {
    id: "4",
    img: "https://images.unsplash.com/photo-1551316679-9c6ae9dec224",
    name: "Charlie",
    breed: "French Bulldog",
    sex: "Male",
    location: "Miami, FL",
    health: "Healthy",
    age: "1",
  },
  {
    id: "5",
    img: "https://images.unsplash.com/photo-1551316679-9c6ae9dec224",
    name: "Luna",
    breed: "Siberian Husky",
    sex: "Female",
    location: "Seattle, WA",
    health: "Healthy",
    age: "2",
  },
];

const Pets = () => {
  return (
    <>
      <DataTable columns={columns} data={petData} />
    </>
  );
};

export default Pets;
