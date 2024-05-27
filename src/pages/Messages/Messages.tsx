import { DataTable } from "@/components/Table/DataTable";
import { columns } from "./columns";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import service from "@/appwrite/config";
import Loader from "@/components/Loader/Loader";
import { toast } from "react-toastify";
import { Outlet } from "react-router-dom";

const Message = () => {
  const {
    data: messages,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["messages"],
    queryFn: fetchMessages,
    refetchOnMount: true,
  });

  const queryClient = useQueryClient();

  const { mutate: deleteMessageMn } = useMutation({
    mutationFn: (id: string) => service.deleteContact(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["messages"] });
      toast.success("Message deleted successfully");
    },
    onError: () => {
      toast.error("Failed to delete message!");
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
        title="Message List"
        columns={columns}
        data={messages!}
        deleteFn={deleteMessageMn}
      />
    </div>
  );
};

const fetchMessages = async () => {
  try {
    const res = await service.getContacts();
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
