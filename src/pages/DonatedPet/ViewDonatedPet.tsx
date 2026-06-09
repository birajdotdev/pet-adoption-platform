import ViewModel from "@/components/Model/ViewModel";
import { useMutation, useQuery } from "convex/react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { api } from "@/convex/_generated/api";

const ViewDonatedPet = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const data = useQuery(
    api.donatedPets.get,
    id ? { id: id as any } : "skip"
  );
  const updateDonatedPetStatus = useMutation(api.donatedPets.updateStatus);

  const handelChange = async (value: string) => {
    try {
      await updateDonatedPetStatus({
        id: id as any,
        status: value as "pending" | "approved" | "rejected",
      });
      toast.success("Status updated successfully");
    } catch {
      toast.error("Failed to update status");
    }
  };

  return (
    <>
      <ViewModel
        title="View Donated Pet"
        closeAction={() => navigate("/admin/donated-pets")}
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
