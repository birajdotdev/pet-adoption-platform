import { DataTable } from "@/components/Table/DataTable";
import { PetEnquiryType, columns } from "./columns";
import ViewEnquiry from "./ViewEnquiry";
import { Dialog } from "@/components/ui/dialog";

const EnquiryData: PetEnquiryType[] = [
  {
    id: "1",
    petOfInterest: "Dog",
    name: "Jack",
    email: "birajshrestha2007@gmail.com",
    submittedAt: "2021-07-01",
    status: "pending",
  },
  {
    id: "2",
    petOfInterest: "Cat",
    name: "Emma",
    email: "emma@example.com",
    submittedAt: "2021-07-05",
    status: "approved",
  },
  {
    id: "3",
    petOfInterest: "Bird",
    name: "Oliver",
    email: "oliver@example.com",
    submittedAt: "2021-07-10",
    status: "rejected",
  },
];

const PetsEnquiry = () => {
  return (
    <Dialog>
      <DataTable
        title="Pets Enquiry List"
        columns={columns}
        data={EnquiryData}
      />
      <ViewEnquiry />
    </Dialog>
  );
};

export default PetsEnquiry;
