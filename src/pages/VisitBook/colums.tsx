import ThreeDotMenu from "@/components/DropDown/ThreeDotMenu";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectItem,
  SelectTrigger,
  SelectContent,
} from "@/components/ui/select";
import { useMutation } from "convex/react";
import { ColumnDef } from "@tanstack/react-table";
import { useState } from "react";
import { toast } from "react-toastify";
import { api } from "@/convex/_generated/api";

export type VisitBookType = {
  id: string;
  name: string;
  email: string;
  phone: string;
  visitDate: string;
  visitTime: string;
  status: "pending" | "approved" | "rejected";
};

export const columns: ColumnDef<VisitBookType>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() ? "indeterminate" : false)
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
  },
  {
    accessorKey: "name",
    header: () => <div>Name</div>,
    cell: ({ row }) => <div>{row.getValue("name")}</div>,
  },
  {
    accessorKey: "email",
    header: () => <div>Email</div>,
    cell: ({ row }) => <div>{row.getValue("email")}</div>,
  },
  {
    accessorKey: "phone",
    header: () => <div>Phone</div>,
    cell: ({ row }) => <div>{row.getValue("phone")}</div>,
  },
  {
    accessorKey: "visitDate",
    header: () => <div>Date</div>,
    cell: ({ row }) => <div>{row.getValue("visitDate")}</div>,
  },
  {
    accessorKey: "visitTime",
    header: () => <div>Time</div>,
    cell: ({ row }) => (
      <div className="capitalize">{row.getValue("visitTime")}</div>
    ),
  },
  {
    accessorKey: "status",
    header: () => <div>Status</div>,
    cell: ({ row }) => {
      const [status, setStatus] = useState<string>(row.getValue("status"));
      const updateStatus = useMutation(api.visitBookings.updateStatus);

      const updateStatusMn = async ({
        id,
        status,
      }: {
        id: string;
        status: string;
      }) => {
        try {
          await updateStatus({
            id: id as any,
            status: status as "pending" | "approved" | "rejected",
          });
          toast.success("Status updated successfully");
        } catch {
          toast.error("Failed to update status");
        }
      };

      return (
        <Select
          onValueChange={(value) => {
            updateStatusMn({ id: row.original.id, status: value });
            setStatus(value);
          }}
          defaultValue={row.getValue("status")}
        >
          <SelectTrigger className="border-none outline-hidden bg-transparent p-0 focus-visible:ring-transparent ring-offset-transparent focus:ring-transparent focus:ring-offset-transparent">
            <Badge variant={getStatusVariant(row.getValue("status") as string)}>
              {row.getValue("status") as string}
            </Badge>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="approved">Approved</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="rejected">Rejected</SelectItem>
          </SelectContent>
        </Select>
      );
    },
  },
  {
    accessorKey: "actions",
    header: () => <div>Actions</div>,
    id: "actions",
    cell: ({ row }) => {
      const deleteVisitor = useMutation(api.visitBookings.remove);

      const deleteVisitorMn = async (id: string) => {
        try {
          await deleteVisitor({ id: id as any });
          toast.success("Visitor deleted successfully");
        } catch {
          toast.error("Failed to delete visitor");
        }
      };

      return (
        <ThreeDotMenu
          id={row.original.id}
          options={{ edit: false, view: true, delete: true }}
          onDelete={deleteVisitorMn}
        />
      );
    },
  },
];

const getStatusVariant = (status: string) => {
  switch (status) {
    case "pending":
      return "warning";
    case "approved":
      return "success";
    case "rejected":
      return "destructive";
    default:
      return "default";
  }
};
