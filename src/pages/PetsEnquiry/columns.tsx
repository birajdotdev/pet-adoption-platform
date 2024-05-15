import ThreeDotMenu from "@/components/DropDown/ThreeDotMenu";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectItem,
  SelectTrigger,
  SelectContent,
} from "@/components/ui/select";
import { ColumnDef } from "@tanstack/react-table";
import { useState } from "react";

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
          (table.getIsSomePageRowsSelected() && "indeterminate")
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
    accessorKey: "id",
    header: () => <div>ID</div>,
    cell: ({ row }) => <div>{row.getValue("id")}</div>,
  },
  {
    accessorKey: "petOfInterest",
    header: () => <div>Pet of Interest</div>,
    cell: ({ row }) => <div>{row.getValue("petOfInterest")}</div>,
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
    accessorKey: "submittedAt",
    header: () => <div>Submitted At</div>,
    cell: ({ row }) => <div>{row.getValue("submittedAt")}</div>,
  },
  {
    accessorKey: "status",
    header: () => <div>Status</div>,
    cell: ({ row }) => {
      const initialStatus = row.getValue("status");
      const [status, setStatus] = useState(initialStatus);

      return (
        <Select
          onValueChange={(value) => setStatus(value)}
          defaultValue={status as string}
        >
          <SelectTrigger className="border-none outline-none bg-transparent p-0 focus-visible:ring-transparent ring-offset-transparent focus:ring-transparent focus:ring-offset-transparent">
            <Badge variant={getStatusVariant(status as string)}>
              {status as string}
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
    cell: ({ row }) => (
      <ThreeDotMenu
        id={row.getValue("id")}
        options={{ edit: false, view: true, delete: true }}
        onDelete={function (id: string): void {
          console.log(id);
          throw new Error("Function not implemented.");
        }}
      />
    ),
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
