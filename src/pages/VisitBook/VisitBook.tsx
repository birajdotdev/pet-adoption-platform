import { DataTable } from "@/components/Table/DataTable";
import { columns } from "./colums";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import service from "@/appwrite/config";
import Loader from "@/components/Loader/Loader";
import { toast } from "react-toastify";
import { Outlet } from "react-router-dom";

const VisitBook = () => {
  const {
    data: VisitBook,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["VisitBook"],
    queryFn: fetchVisitBook,
    refetchOnMount: true,
  });

  const queryClient = useQueryClient();

  const { mutate: deleteEnquiryMn } = useMutation({
    mutationFn: (id: string) => service.deletePetEnquiry(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["VisitBook"] });
      toast.success("Pet Enquiry deleted successfully");
    },
    onError: () => {
      toast.error("Failed to delete VisitBook");
    },
  });

  if (isLoading) {
    return <Loader className="!h-full" />;
  }

  if (error) {
    return <h1>Error</h1>;
  }

  return (
    <>
      <Outlet />
      <DataTable
        title="Visit Book List"
        columns={columns}
        data={VisitBook!}
        deleteFn={deleteEnquiryMn}
      />
    </>
  );
};

const fetchVisitBook = async () => {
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

export default VisitBook;
