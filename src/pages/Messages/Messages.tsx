import { DataTable } from "@/components/Table/DataTable";
import { columns } from "./columns";
import Loader from "@/components/Loader/Loader";
import { toast } from "react-toastify";
import { Outlet } from "react-router-dom";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

const Message = () => {
  const messages = useQuery(api.contacts.list);
  const deleteMessage = useMutation(api.contacts.remove);

  const deleteMessageMn = async (id: string) => {
    try {
      await deleteMessage({ id: id as any });
      toast.success("Message deleted successfully");
    } catch {
      toast.error("Failed to delete message!");
    }
  };

  if (messages === undefined) {
    return <Loader className="h-full!" />;
  }

  return (
    <div className="px-20 py-16">
      <Outlet />
      <DataTable
        title="Message List"
        columns={columns}
        data={messages.map((message: any) => ({
          id: message.id,
          name: message.name,
          email: message.email,
          message: message.message,
        }))}
        deleteFn={deleteMessageMn}
      />
    </div>
  );
};

export default Message;
