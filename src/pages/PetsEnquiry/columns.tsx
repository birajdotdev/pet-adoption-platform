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

export type PetEnquiryType = {
  id: string;
  petOfInterest: string;
  name: string;
  email: string;
  submittedAt: string;
  status: "pending" | "approved" | "rejected";
};

export const columns: ColumnDef<PetEnquiryType>[] = [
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
    header: () => <div>Enquirer Name</div>,
    cell: ({ row }) => <div>{row.getValue("name")}</div>,
  },
  {
    accessorKey: "email",
    header: () => <div>Email</div>,
    cell: ({ row }) => <div>{row.getValue("email")}</div>,
  },
  {
    accessorKey: "petOfInterest",
    header: () => <div className="text-center">Pet of Interest</div>,
    cell: ({ row }) => {
      const id = row.getValue("petOfInterest");
      return (
        <div className="w-40 overflow-hidden text-ellipsis whitespace-nowrap text-center">
          {id as string}
        </div>
      );
    },
  },
  {
    accessorKey: "submittedAt",
    header: () => <div>Submitted At</div>,
    cell: ({ row }) => <div>{row.getValue("submittedAt")}</div>,
  },
  {
    accessorKey: "status",
    header: () => <div>Status</div>,
    cell: ({ row }) => {
      const [status, setStatus] = useState<string>(row.getValue("status"));
      const updateStatus = useMutation(api.petEnquiries.updateStatus);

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
      const deleteEnquiry = useMutation(api.petEnquiries.remove);

      const deleteEnquiryMn = async (id: string) => {
        try {
          await deleteEnquiry({ id: id as any });
          toast.success("Pet Enquiry deleted successfully");
        } catch {
          toast.error("Failed to delete pet enquiry");
        }
      };

      return (
        <ThreeDotMenu
          id={row.original.id}
          options={{ edit: false, view: true, delete: true }}
          onDelete={deleteEnquiryMn}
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
