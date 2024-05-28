import service from "@/appwrite/config";
import ViewModel from "@/components/Model/ViewModel";
import useEmail from "@/hooks/useEmail";
import donatedPetStatusTemplate from "@/templates/donatedPetStatusTemplate";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

const ViewDonatedPet = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const { data, isLoading, error } = useQuery({
    queryKey: ["donatedPets", id],
    queryFn: () => service.getDonatedPet(id as string),
    refetchOnMount: true,
  });

  const donatedDate = new Date(data?.$createdAt).toISOString().split("T")[0];

  const queryClient = useQueryClient();

  const [status, setStatus] = useState<string>(data?.status);

  const { sendEmail } = useEmail({
    email: data?.donorEmail,
    subject:
      status === "approved"
        ? `Donation of ${data?.name} Approved`
        : `Donation of ${data?.name} Rejected`,
    body: donatedPetStatusTemplate({
      status: status,
      petName: data?.name,
      donorName: data?.donorName,
      donationDate: donatedDate,
    }),
  });

  const { mutate: updateDonatedPetStatusMn } = useMutation({
    mutationFn: (status: string) =>
      service.updateDonatedPetStatus(id as string, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["donatedPets"] });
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
    updateDonatedPetStatusMn(value);
    setStatus(value);
  };

  return (
    <>
      <ViewModel
        title="View Donated Pet"
        closeAction={() => navigate("/admin/donated-pets")}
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
            label: "Breed",
            value: data?.breed,
            disabled: true,
          },
          {
            label: "Sex",
            value: data?.sex,
            disabled: true,
          },
          {
            label: "Location",
            value: data?.location,
            disabled: true,
          },
          {
            label: "Age",
            value: data?.age,
            disabled: true,
          },
          {
            label: "Donor Name",
            value: data?.donorName,
            disabled: true,
          },
          {
            label: "Donor Email",
            value: data?.donorEmail,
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

export default ViewDonatedPet;
