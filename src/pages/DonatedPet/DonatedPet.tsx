import { useQuery } from "@tanstack/react-query";
import { Outlet } from "react-router-dom";
import { DataTable } from "../../components/Table/DataTable";
import { columns } from "./columns";
import service from "@/appwrite/config";
import { petsSchemaInterface } from "@/types/FormSchema/modelSchema/petsSchema";
import Loader from "@/components/Loader/Loader";
import { Dialog } from "@/components/ui/dialog";

const DonatedPet = () => {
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
    return <Loader className="!h-full" />;
  }

  if (error) {
    return <h1>Error</h1>;
  }

  return (
    <Dialog>
      <Outlet />
      <DataTable
        title="Pets List"
        columns={columns}
        data={pets!}
          
      />
    </Dialog>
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
        status: "pending"
      };
    });

    return data;
  } catch (err) {
    console.log(err);
  }
};

export default DonatedPet;

