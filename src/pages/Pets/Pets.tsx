import { Outlet } from "react-router-dom";
import { DataTable } from "../../components/Table/DataTable";
import { columns } from "./columns";
import Loader from "@/components/Loader/Loader";
import { toast } from "react-toastify";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

const Pets = () => {
  const pets = useQuery(api.pets.list);
  const removePet = useMutation(api.pets.remove);

  const deletePet = async (id: string) => {
    try {
      await removePet({ id: id as any });
      toast.success("Pet deleted successfully");
    } catch {
      toast.error("Failed to delete pet");
    }
  };

  if (pets === undefined) {
    return <Loader className="h-full!" />;
  }

  return (
    <div className="px-20 py-16">
      <Outlet />
      <DataTable
        title="Pets List"
        columns={columns}
        data={pets.map((pet: any) => ({
          id: pet.id,
          img: pet.image1Url,
          name: pet.name,
          breed: pet.breed,
          sex: pet.sex,
          location: pet.location,
          health: pet.health,
          age: pet.age,
        }))}
        addButton="Add Pet"
        deleteFn={deletePet}
      />
    </div>
  );
};

export default Pets;
