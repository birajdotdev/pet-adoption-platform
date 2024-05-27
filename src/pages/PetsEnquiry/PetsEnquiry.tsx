import { DataTable } from "@/components/Table/DataTable";
import { columns } from "./columns";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import service from "@/appwrite/config";
import Loader from "@/components/Loader/Loader";
import { toast } from "react-toastify";
import { Outlet } from "react-router-dom";

const PetsEnquiry = () => {
  const {
    data: petsEnquiries,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["petsEnquiry"],
    queryFn: fetchPetsEnquiry,
    refetchOnMount: true,
  });

  const queryClient = useQueryClient();

  const { mutate: deleteEnquiryMn } = useMutation({
    mutationFn: (id: string) => service.deletePetEnquiry(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["petsEnquiry"] });
      toast.success("Pet Enquiry deleted successfully");
    },
    onError: () => {
      toast.error("Failed to delete pet enquiry");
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
        title="Pets Enquiry List"
        columns={columns}
        data={petsEnquiries!}
        deleteFn={deleteEnquiryMn}
      />
    </div>
  );
};

const fetchPetsEnquiry = async () => {
  try {
    const res = await service.getPetEnquiries();
    const data = res.documents.map((item: any) => {
      return {
        id: item.$id,
        petOfInterest: item.petOfInterest,
        name: item.name,
        email: item.email,
        submittedAt: item.submittedAt,
        status: item.status,
        message: item.message,
      };
    });
    return data;
  } catch (err) {
    console.log(err);
  }
};

export default PetsEnquiry;
