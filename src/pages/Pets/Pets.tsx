import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Outlet } from "react-router-dom";
import { DataTable } from "../../components/Table/DataTable";
import { columns } from "./columns";
import service from "@/appwrite/config";
import { petsSchemaInterface } from "@/types/FormSchema/modelSchema/petsSchema";
import Loader from "@/components/Loader/Loader";
import { Dialog } from "@/components/ui/dialog";
import { toast } from "react-toastify";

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

  const queryClient = useQueryClient();

  const { mutate: deletePet } = useMutation({
    mutationFn: (id: string) => service.deletePet(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["pets"] });
      toast.success("Pet deleted successfully");
    },
    onError: () => {
      toast.error("Failed to delete pet");
    },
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
        addButton="Add Pet"
        deleteFn={deletePet}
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
      };
    });

    return data;
  } catch (err) {
    console.log(err);
  }
};

export default Pets;
