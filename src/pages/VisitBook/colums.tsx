import service from "@/appwrite/config";
import ThreeDotMenu from "@/components/DropDown/ThreeDotMenu";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectItem,
  SelectTrigger,
  SelectContent,
} from "@/components/ui/select";
import { useMutation,useQueryClient } from "@tanstack/react-query";
import { ColumnDef } from "@tanstack/react-table";
import { toast } from "react-toastify";

export type VisitBookType = {
  id: string;
  petOfInterest: string;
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
    cell: ({ row }) => <div className="capitalize">{row.getValue("visitTime")}</div>,
  },
  {
    accessorKey: "status",
    header: () => <div>Status</div>,
    cell: ({ row }) => {
      const queryClient = useQueryClient();

      const { mutate: updateStatusMn } = useMutation({
        mutationFn: ({ id, status }: { id: string; status: string }) =>
          updateStatus(id, status),
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: ["visitors"] });
          toast.success("Status updated successfully");
        },
        onError: () => {
          toast.error("Failed to update status");
        },
      });

      const updateStatus = async (id: string, status: string) => {
        try {
          await service.updateVisitorStatus(id, status);
          return;
        } catch (err) {
          console.log(err);
        }
      };

      return (
        <Select
          onValueChange={(value) => {
            updateStatusMn({ id: row.getValue("id"), status: value as string });
          }}
          defaultValue={row.getValue("status")}
        >
          <SelectTrigger className="border-none outline-none bg-transparent p-0 focus-visible:ring-transparent ring-offset-transparent focus:ring-transparent focus:ring-offset-transparent">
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
      const queryClient = useQueryClient();

      const { mutate: deleteVisitorMn } = useMutation({
        mutationFn: (id: string) => service.deleteVisitor(id),
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: ["visitors"] });
          toast.success("Visitor deleted successfully");
        },
        onError: () => {
          toast.error("Failed to delete visitor");
        },
      });
      return (
        <ThreeDotMenu
          id={row.getValue("id")}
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
