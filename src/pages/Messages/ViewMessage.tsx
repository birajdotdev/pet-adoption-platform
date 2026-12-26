import ViewModel from "@/components/Model/ViewModel";
import { useQuery } from "convex/react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "@/convex/_generated/api";

const ViewMessage = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const data = useQuery(
    api.contacts.get,
    id ? { id: id as any } : "skip",
  ) as any;

  return (
    <>
      <ViewModel
        title="Message Details"
        closeAction={() => navigate("/admin/messages")}
        isLoading={data === undefined}
        error={null}
        elements={[
          {
            label: "ID",
            value: data?.id,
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
