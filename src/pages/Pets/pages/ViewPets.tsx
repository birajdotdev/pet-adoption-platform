import ViewModel from "@/components/Model/ViewModel";
import { useQuery } from "convex/react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "@/convex/_generated/api";

const ViewPets = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const pet = useQuery(api.pets.get, id ? { id: id as any } : "skip");

  return (
    <ViewModel
      title="Pet Details"
      isLoading={pet === undefined}
      error={null}
      elements={[
        {
          label: "ID",
          value: pet?.id,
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
