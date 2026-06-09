import ViewModel from "@/components/Model/ViewModel";
import { useMutation, useQuery } from "convex/react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { api } from "@/convex/_generated/api";

const ViewBook = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const data = useQuery(api.visitBookings.get, id ? { id: id as any } : "skip");
  const updateVisitorStatus = useMutation(api.visitBookings.updateStatus);

  const [status, setStatus] = useState<string | undefined>(undefined);

  const updateVisitorStatusMn = async (status: string) => {
    try {
      await updateVisitorStatus({
        id: id as any,
        status: status as "pending" | "approved" | "rejected",
      });
      toast.success("Status updated successfully");
    } catch {
      toast.error("Failed to update status");
    }
  };

  const handelChange = (value: string) => {
    updateVisitorStatusMn(value);
    setStatus(value);
  };

  return (
    <>
      <ViewModel
        title="Visit Book"
        closeAction={() => navigate("/admin/visit-book")}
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
            label: "Phone",
            value: data?.phone,
            disabled: true,
          },
          {
            label: "Visit Date",
            value: data?.visitDate,
            disabled: true,
          },
          {
            label: "Visit Time",
            value: data?.visitTime,
            disabled: true,
          },
          {
            label: "Visit Purpose",
            value: data?.visitPurpose,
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

export default ViewBook;
