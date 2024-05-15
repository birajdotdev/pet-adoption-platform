import Loader from "@/components/Loader/Loader";
import { DataTable } from "@/components/Table/DataTable";
import { useQuery } from "@tanstack/react-query";
import service from "../../appwrite/config";
import { columns } from "./column";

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
  if (isLoading) {
    return <Loader className="!h-full" />;
  }

  if (error) {
    return <h1>Error</h1>;
  }
  return (
    <div>
      <DataTable
        columns={columns}
        data={subscribers}
        title="Subscribers List"
      />
    </div>
  );
};

export default Subscribers;
