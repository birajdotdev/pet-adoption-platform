import service from "@/appwrite/config";
import ViewModel from "@/components/Model/ViewModel";
import { useQuery } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";

const ViewMessage = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const { data, isLoading, error } = useQuery({
    queryKey: ["messages", id],
    queryFn: () => service.getContact(id as string),
    refetchOnMount: true,
  });
  return (
    <>
      <ViewModel
        title="Message Details"
        closeAction={() => navigate("/admin/messages")}
        isLoading={isLoading}
        error={error}
        elements={[
          {
            label: "ID",
            value: data?.$id,
            disabled: true,
          },
          {
            label: "Name",
            value: data?.name,
            disabled: true,
          },
          {
            label: "Email",
            value: data?.email,
            disabled: true,
          },
          {
            label: "Message",
            value: data?.message,
            disabled: true,
            type: "textarea",
          },
        ]}
      />
    </>
  );
};

export default ViewMessage;
