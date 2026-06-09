import { useMutation, useQuery } from "convex/react";
import { Outlet } from "react-router-dom";
import { DataTable } from "../../components/Table/DataTable";
import { columns } from "./columns";
import { toast } from "react-toastify";
import { api } from "@/convex/_generated/api";

const DonatedPet = () => {
  const donatedPets = useQuery(api.donatedPets.list);
  const removeDonatedPet = useMutation(api.donatedPets.remove);

  const deleteDonatedPet = async (id: string) => {
    try {
      await removeDonatedPet({ id: id as any });
      toast.success(" Donated Pet deleted successfully");
    } catch {
      toast.error("Failed to delete donated pet");
    }
  };

  const rows =
    donatedPets?.map((item) => ({
      id: item.id,
      name: item.name,
      breed: item.breed,
      sex: item.sex,
      location: item.location,
      age: item.age,
      donorName: item.donorName,
      donorEmail: item.donorEmail,
      donatedDate: new Date(item.createdAt).toISOString().split("T")[0],
      status: item.status,
    })) ?? [];

  return (
    <div className="px-20 py-16">
      <Outlet />
      <DataTable
        title=" Donated Pets List"
        columns={columns}
        data={rows}
        deleteFn={deleteDonatedPet}
      />
    </div>
  );
};

export default DonatedPet;
