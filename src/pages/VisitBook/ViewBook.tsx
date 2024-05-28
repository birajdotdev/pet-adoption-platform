import service from "@/appwrite/config";
import ViewModel from "@/components/Model/ViewModel";
import useEmail from "@/hooks/useEmail";
import visitBookStatusTemplate from "@/templates/visitBookStatusTemplate";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

const ViewBook = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const { data, isLoading, error } = useQuery({
    queryKey: ["visitors", id],
    queryFn: () => service.getVisitor(id as string),
    refetchOnMount: true,
  });

  const queryClient = useQueryClient();

  const [status, setStatus] = useState<string>(data?.status);

  const { sendEmail } = useEmail({
    email: data?.email,
    subject: status === "approved" ? "Visit Approved" : "Visit Rejected",
    body: visitBookStatusTemplate({
      name: data?.name,
      status: status,
      visitTime: data?.visitTime,
      visitDate: data?.visitDate,
    }),
  });

  const { mutate: updateVisitorStatusMn } = useMutation({
    mutationFn: (status: string) =>
      service.updateVisitorStatus(id as string, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["visitors"] });
      toast.success("Status updated successfully");
    },
    onError: () => {
      toast.error("Failed to update status");
    },
    onSettled: () => {
      if (status !== "pending") sendEmail();
    },
  });

  const handelChange = (value: string) => {
    updateVisitorStatusMn(value);
    setStatus(value);
  };

  return (
    <>
      <ViewModel
        title="Visit Book"
        closeAction={() => navigate("/admin/visit-book")}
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
