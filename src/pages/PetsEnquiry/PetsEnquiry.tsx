import { DataTable } from "@/components/Table/DataTable";
import { columns } from "./columns";
import Loader from "@/components/Loader/Loader";
import { toast } from "react-toastify";
import { Outlet } from "react-router-dom";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

const PetsEnquiry = () => {
  const petsEnquiries = useQuery(api.petEnquiries.list);
  const deleteEnquiry = useMutation(api.petEnquiries.remove);

  const deleteEnquiryMn = async (id: string) => {
    try {
      await deleteEnquiry({ id: id as any });
      toast.success("Pet Enquiry deleted successfully");
    } catch {
      toast.error("Failed to delete pet enquiry");
    }
  };

  if (petsEnquiries === undefined) {
    return <Loader className="!h-full" />;
  }

  return (
    <div className="px-20 py-16">
      <Outlet />
      <DataTable
        title="Pets Enquiry List"
        columns={columns}
        data={petsEnquiries.map((enquiry: any) => ({
          id: enquiry.id,
          petOfInterest: enquiry.petOfInterest,
          name: enquiry.name,
          email: enquiry.email,
          submittedAt: enquiry.submittedAt,
          status: enquiry.status,
          message: enquiry.message,
        }))}
        deleteFn={deleteEnquiryMn}
      />
    </div>
  );
};

export default PetsEnquiry;
