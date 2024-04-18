import { DataTable } from "@/components/Table/DataTable";
import { SubscribersType, columns } from "./column";

const subscribersData: SubscribersType[] = [
  {
    id: "1",
    email: "hello@gmail.com",
  },
  {
    id: "2",
    email: "world@gmail.com",
  },
  { id: "3", email: "example@gmail.com" },
  { id: "4", email: "test@gmail.com" },
  { id: "5", email: "user@gmail.com" },
  { id: "6", email: "contact@gmail.com" },
  { id: "7", email: "info@gmail.com" },
];

const Subscribers = () => {
  return (
    <div>
      <DataTable columns={columns} data={subscribersData} title="Subscribers List" />
    </div>
  );
};

export default Subscribers;
