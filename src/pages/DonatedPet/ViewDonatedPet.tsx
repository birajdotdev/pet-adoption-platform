import service from "@/appwrite/config";
import ViewModel from "@/components/Model/ViewModel";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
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

  const queryClient = useQueryClient();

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
  });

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
            label: "Status",
            value: data?.status,
            type: "select",
            options: [
                { label: "Approved", value: "approved" },
                { label: "Pending", value: "pending" },
                { label: "Rejected", value: "rejected" },
            ],
            disabled: false,
            selectOnChange: updateDonatedPetStatusMn,
          },
        ]}
      />
    </>
  );
};

export default ViewDonatedPet;
