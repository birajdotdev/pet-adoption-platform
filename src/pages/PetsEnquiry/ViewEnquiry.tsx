import service from "@/appwrite/config";
import ViewModel from "@/components/Model/ViewModel";
import useEmail from "@/hooks/useEmail";
import petEnquiryStatusTemplate from "@/templates/petEnquiryStatusTemplate";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

const ViewEnquiry = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const { data, isLoading, error } = useQuery({
    queryKey: ["enquiryDetails", id],
    queryFn: () => service.getPetEnquiry(id as string),
    refetchOnMount: true,
  });

  const queryClient = useQueryClient();

  const [status, setStatus] = useState<string>(data?.status);

  const { data: petName } = useQuery({
    queryKey: ["petName", data?.petOfInterest],
    queryFn: async () => service.getPetName(data?.petOfInterest as string),
    refetchOnMount: true,
  });

  const { sendEmail } = useEmail({
    email: data?.email,
    subject:
      status === "approved" ? "Pet Enquiry Approved" : "Pet Enquiry Rejected",
    body: petEnquiryStatusTemplate({
      name: data?.name,
      status: status,
      petName: petName,
    }),
  });

  const { mutate: updateStatusMn } = useMutation({
    mutationFn: (status: string) =>
      service.updatePetEnquiryStatus(id as string, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["petsEnquiry"] });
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
    updateStatusMn(value);
    setStatus(value);
  };

  return (
    <>
      <ViewModel
        title="View Pet Enquiry"
        closeAction={() => navigate("/admin/pets-enquiry")}
        isLoading={isLoading}
        error={error}
        elements={[
          {
            label: "Enquiry ID",
            value: data?.$id,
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
