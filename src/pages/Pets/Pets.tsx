import { useQuery } from "@tanstack/react-query";
import { Outlet } from "react-router-dom";
import { DataTable } from "../../components/Table/DataTable";
import { columns } from "./columns";
import service from "@/appwrite/config";
import { petsSchemaInterface } from "@/types/FormSchema/modelSchema/petsSchema";
import { TailSpin } from "react-loader-spinner";
import Loader from "@/components/Loader/Loader";

const Pets = () => {
  const {
    data: pets,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["pets"],
    queryFn: fetchPets,
    refetchOnMount: true,
  });

  if (isLoading) {
    return <Loader />;
  }

  if (error) {
    return <h1>Error</h1>;
  }

  return (
    <>
      <Outlet />
      <DataTable
        title="Pets List"
        columns={columns}
        data={pets!}
        addButton="Add Pet"
      />
    </>
  );
};

const fetchPets = async () => {
  try {
    let res = await service.getPets();
    const data = res.documents.map((item: petsSchemaInterface) => {
      return {
        id: item.$id,
        img: service.getFilePreview(item.image1 as string),
        name: item.name,
        breed: item.breed,
        sex: item.sex,
        location: item.location,
        health: item.health,
        age: item.age,
      };
    });

    return data;
  } catch (err) {
    console.log(err);
  }
};

export default Pets;
