import { Outlet } from "react-router-dom";
import { DataTable } from "../../components/Table/DataTable";
import { UserType, columns } from "./columns";
import { Dialog } from "@/components/ui/dialog";

const UserData: UserType[] = [
  {
    id: "1",
    img: "https://images.unsplash.com/photo-1551316679-9c6ae9dec224",
    name: "Jack",
    email: "jack@gmail.com",
  },
  {
    id: "2",
    img: "https://images.unsplash.com/photo-1551316679-9c6ae9dec224",
    name: "Porter",
    email: "porter@gmail.com",
  },
  {
    id: "3",
    img: "https://images.unsplash.com/photo-1551316679-9c6ae9dec224",
    name: "Tom",
    email: "tom@gmail.com",
  },
  {
    id: "4",
    img: "https://images.unsplash.com/photo-1551316679-9c6ae9dec224",
    name: "Charlie",
    email: "charlile@gmail.com",
  },
  {
    id: "5",
    img: "https://images.unsplash.com/photo-1551316679-9c6ae9dec224",
    name: "Harry",
    email: "harry@gmail.com",
  },
];

const Users = () => {
  return (
    <Dialog>
      <Outlet />
      <DataTable title="Users List" columns={columns} data={UserData} />
    </Dialog>
  );
};

export default Users;
