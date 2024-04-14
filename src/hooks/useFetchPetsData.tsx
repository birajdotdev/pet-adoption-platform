import service from "@/appwrite/config";
import { PetType } from "@/pages/Pets/columns";
import { petsSchemaInterface } from "@/types/FormSchema/modelSchema/petsSchema";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const useFetchPetsData = () => {
  const [pets, setPets] = useState<PetType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const location = useLocation();

  const fetchPets = () => {
    try {
      setIsLoading(true);
      service.getPets().then((res) => {
        const data = res.documents.map((item: petsSchemaInterface) => {
          return {
            id: item.$id,
            img: service.getFilePreview(item.image1 as string),
            name: item.name,
            breed: item.breed,
            sex: item.sex,
            location: item.location,
            health: item.health,
            age: item.age,
          };
        });
        setPets(data);
      });
    } catch (error: any) {
      setError(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPets();
  }, []);

  useEffect(() => {
    fetchPets();
  }, [location.pathname]);

  return { pets, isLoading, error };
};

export default useFetchPetsData;
