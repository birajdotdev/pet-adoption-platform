import Loader from "@/components/Loader/Loader";
import { DataTable } from "@/components/Table/DataTable";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import service from "../../appwrite/config";
import { columns } from "./column";
import { toast } from "react-toastify";

const Subscribers = () => {
  async function getSubscribers() {
    const res = await service.getSubscribersEmail();
    return res.documents.map((item: any) => {
      return {
        id: item.$id,
        email: item.email,
      };
    });
  }
  const {
    data: subscribers,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["subscribers"],
    queryFn: getSubscribers,
    refetchOnMount: true,
  });

  const queryClient = useQueryClient();

  const { mutate: deleteSubscriber } = useMutation({
    mutationFn: (id: string) => service.deleteSubscriber(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["subscribers"] });
      toast.success("Subscriber deleted successfully");
    },
    onError: () => {
      toast.error("Failed to delete Subscriber");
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
      <DataTable
        columns={columns}
        data={subscribers}
        title="Subscribers List"
        deleteFn={deleteSubscriber}
      />
    </div>
  );
};

export default Subscribers;
