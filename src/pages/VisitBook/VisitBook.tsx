import { DataTable } from "@/components/Table/DataTable";
import { columns } from "./colums";
import Loader from "@/components/Loader/Loader";
import { toast } from "react-toastify";
import { Outlet } from "react-router-dom";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

const VisitBook = () => {
  const visitors = useQuery(api.visitBookings.list);
  const deleteVisitor = useMutation(api.visitBookings.remove);

  const deleteVisitorMn = async (id: string) => {
    try {
      await deleteVisitor({ id: id as any });
      toast.success("Visitor deleted successfully");
    } catch {
      toast.error("Failed to delete Visitor");
    }
  };

  if (visitors === undefined) {
    return <Loader className="!h-full" />;
  }

  return (
    <div className="px-20 py-16">
      <Outlet />
      <DataTable
        title="Visit Book List"
        columns={columns}
        data={visitors.map((visitor: any) => ({
          id: visitor.id,
          name: visitor.name,
          email: visitor.email,
          phone: visitor.phone,
          visitDate: visitor.visitDate,
          visitTime: visitor.visitTime,
          visitPurpose: visitor.visitPurpose,
          status: visitor.status,
        }))}
        deleteFn={deleteVisitorMn}
      />
    </div>
  );
};

export default VisitBook;
