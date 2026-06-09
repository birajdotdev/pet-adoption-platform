import ViewModel from "@/components/Model/ViewModel";
import { useMutation, useQuery } from "convex/react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { api } from "@/convex/_generated/api";

const ViewEnquiry = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const data = useQuery(api.petEnquiries.get, id ? { id: id as any } : "skip");
  const updatePetEnquiryStatus = useMutation(api.petEnquiries.updateStatus);

  const [status, setStatus] = useState<string | undefined>(undefined);

  const updateStatusMn = async (status: string) => {
    try {
      await updatePetEnquiryStatus({
        id: id as any,
        status: status as "pending" | "approved" | "rejected",
      });
      toast.success("Status updated successfully");
    } catch {
      toast.error("Failed to update status");
    }
  };

  const handelChange = (value: string) => {
    updateStatusMn(value);
    setStatus(value);
  };

  return (
    <>
      <ViewModel
        title="View Pet Enquiry"
        closeAction={() => navigate("/admin/pets-enquiry")}
        isLoading={data === undefined}
        error={null}
        elements={[
          {
            label: "Enquiry ID",
            value: data?.id,
            disabled: true,
          },
          {
            label: "Enquirer Name",
            value: data?.name,
            disabled: true,
          },
          {
            label: "Email",
            value: data?.email,
            disabled: true,
          },
          {
            label: "Pet of Interest",
            value: data?.petOfInterest,
            disabled: true,
          },
          {
            label: "Submitted At",
            value: data?.submittedAt,
            disabled: true,
          },
          {
            label: "Message",
            value: data?.message,
            type: "textarea",
            disabled: true,
          },
          {
            label: "Status",
            value: data?.status,
            type: "select",
            options: [
              { label: "Approved", value: "approved" },
              { label: "Pending", value: "pending" },
              { label: "Rejected", value: "rejected" },
            ],
            disabled: false,
            selectOnChange: handelChange,
          },
        ]}
      />
    </>
  );
};

export default ViewEnquiry;
