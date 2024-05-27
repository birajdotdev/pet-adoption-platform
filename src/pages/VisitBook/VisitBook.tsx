import { DataTable } from "@/components/Table/DataTable";
import { columns } from "./colums";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import service from "@/appwrite/config";
import Loader from "@/components/Loader/Loader";
import { toast } from "react-toastify";
import { Outlet } from "react-router-dom";

const VisitBook = () => {
  const {
    data: visitors,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["visitors"],
    queryFn: fetchVisitBook,
    refetchOnMount: true,
  });

  const queryClient = useQueryClient();

  const { mutate: deleteVisitorMn } = useMutation({
    mutationFn: (id: string) => service.deleteVisitor(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["visitors"] });
      toast.success("Visitor deleted successfully");
    },
    onError: () => {
      toast.error("Failed to delete Visitor");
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
        title="Visit Book List"
        columns={columns}
        data={visitors!}
        deleteFn={deleteVisitorMn}
      />
    </div>
  );
};

const fetchVisitBook = async () => {
  try {
    const res = await service.getVisitors();
    const data = res.documents.map((item: any) => {
      return {
        id: item.$id,
        name: item.name,
        email: item.email,
        phone: item.phone,
        visitDate: item.visitDate,
        visitTime: item.visitTime,
        visitPurpose: item.visitPurpose,
        status: item.status,
      };
    });
    return data;
  } catch (err) {
    console.log(err);
  }
};

export default VisitBook;
