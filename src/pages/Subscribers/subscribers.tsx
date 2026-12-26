import Loader from "@/components/Loader/Loader";
import { DataTable } from "@/components/Table/DataTable";
import { useMutation, useQuery } from "convex/react";
import { columns } from "./column";
import { toast } from "react-toastify";
import { api } from "@/convex/_generated/api";

const Subscribers = () => {
  const subscribers = useQuery(api.subscribers.list);
  const removeSubscriber = useMutation(api.subscribers.remove);

  const deleteSubscriber = async (id: string) => {
    try {
      await removeSubscriber({ id: id as any });
      toast.success("Subscriber deleted successfully");
    } catch {
      toast.error("Failed to delete Subscriber");
    }
  };

  if (subscribers === undefined) {
    return <Loader className="h-full!" />;
  }

  return (
    <div className="px-20 py-16">
      <DataTable
        columns={columns}
        data={subscribers.map((subscriber: any) => ({
          id: subscriber.id,
          email: subscriber.email,
        }))}
        title="Subscribers List"
        deleteFn={deleteSubscriber}
      />
    </div>
  );
};

export default Subscribers;
