import { Outlet } from "react-router-dom";
import { DataTable } from "../../components/Table/DataTable";
import { columns } from "./columns";
import useFetchPetsData from "@/hooks/useFetchPetsData";

const Pets = () => {
  const { pets, isLoading, error } = useFetchPetsData();
  return (
    <>
      <Outlet />
      <DataTable
        columns={columns}
        data={pets}
        isLoading={isLoading}
        error={error}
      />
    </>
  );
};

export default Pets;
