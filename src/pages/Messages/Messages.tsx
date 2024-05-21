import { DataTable } from "@/components/Table/DataTable";
import { columns } from "./columns";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import service from "@/appwrite/config";
import Loader from "@/components/Loader/Loader";
import { toast } from "react-toastify";
import { Outlet } from "react-router-dom";

const Message = () => {
  const {
    data: message,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["message"],
    queryFn: fetchVisitBook,
    refetchOnMount: true,
  });

  const queryClient = useQueryClient();

  const { mutate: deleteVisitorMn } = useMutation({
    mutationFn: (id: string) => service.deleteVisitor(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["message"] });
      toast.success("message deleted successfully");
    },
    onError: () => {
      toast.error("Failed to delete message");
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
        title="Message List"
        columns={columns}
        data={message!}
        deleteFn={deleteVisitorMn}
      />
    </>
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
        message: item.message,
      };
    });
    return data;
  } catch (err) {
    console.log(err);
  }
};

export default Message;
