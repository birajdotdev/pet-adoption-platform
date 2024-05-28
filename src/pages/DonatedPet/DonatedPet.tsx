import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Outlet } from "react-router-dom";
import { DataTable } from "../../components/Table/DataTable";
import { columns } from "./columns";
import service from "@/appwrite/config";
import Loader from "@/components/Loader/Loader";
import { toast } from "react-toastify";

const DonatedPet = () => {
  const {
    data: donatedPets,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["donatedPets"],
    queryFn: fetchDonatedPets,
    refetchOnMount: true,
  });
  const queryClient = useQueryClient();

  const { mutate: deleteDonatedPetMn } = useMutation({
    mutationFn: (id: string) => service.deleteDonatedPet(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["donatedPets"] });
      toast.success(" Donated Pet deleted successfully");
    },
    onError: () => {
      toast.error("Failed to delete donated pet");
    },
  });

  if (isLoading) {
    return <Loader className="!h-full" />;
  }

  if (error) {
    return <h1>Error</h1>;
  }

  return (
    <div className="px-20 py-16">
      <Outlet />
      <DataTable
        title=" Donated Pets List"
        columns={columns}
        data={donatedPets!}
        deleteFn={deleteDonatedPetMn}
      />
    </div>
  );
};

const fetchDonatedPets = async () => {
  try {
    let res = await service.getDonatedPets();
    const data = res.documents.map((item: any) => {
      return {
        id: item.$id,
        name: item.name,
        breed: item.breed,
        sex: item.sex,
        location: item.location,
        age: item.age,
        donorName: item.donorName,
        donorEmail: item.donorEmail,
        donatedDate: new Date(item.$createdAt).toISOString().split("T")[0],
        status: item.status,
      };
    });

    return data;
  } catch (err) {
    console.log(err);
  }
};

export default DonatedPet;
