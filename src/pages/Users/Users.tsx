import { Outlet } from "react-router-dom";
import { DataTable } from "../../components/Table/DataTable";
import { UserType, columns } from "./columns";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

const Users = () => {
  const users = useQuery(api.users.list);
  const rows: UserType[] =
    users?.map((user) => ({
      id: user.id,
      img: user.imageUrl,
      name: user.name,
      email: user.email,
      lastSeenAt: user.lastSeenAt,
    })) ?? [];

  return (
    <div className="px-20 py-16">
      <Outlet />
      <DataTable title="Users List" columns={columns} data={rows} />
    </div>
  );
};

export default Users;
