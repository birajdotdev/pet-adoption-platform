import service from "@/appwrite/config";
import ViewModel from "@/components/Model/ViewModel";
import { useQuery } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";

const ViewPets = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const {
    data: pet,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["pet", id],
    queryFn: () => service.getPet(id as string),
    refetchOnMount: true,
  });

  return (
    <ViewModel
      title="Pet Details"
      isLoading={isLoading}
      error={error}
      elements={[
        {
          label: "ID",
          value: pet?.$id,
          disabled: true,
        },
        {
          label: "Name",
          value: pet?.name,
          disabled: true,
        },
        {
          label: "Breed",
          value: pet?.breed,
          disabled: true,
        },
        {
          label: "Sex",
          value: pet?.sex,
          disabled: true,
        },
        {
          label: "Location",
          value: pet?.location,
          disabled: true,
        },
        {
          label: "Health",
          value: pet?.health,
          disabled: true,
        },
        {
          label: "Age",
          value: pet?.age,
          disabled: true,
        },
      ]}
      closeAction={() => navigate("/admin/pets")}
    />
  );
};

export default ViewPets;
