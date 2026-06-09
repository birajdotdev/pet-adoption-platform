import ThreeDotMenu from "@/components/DropDown/ThreeDotMenu";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { useMutation } from "convex/react";
import { ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown } from "lucide-react";
import { toast } from "react-toastify";
import { api } from "@/convex/_generated/api";

export type SubscribersType = {
  id: string;
  email: string;
};

export const columns: ColumnDef<SubscribersType>[] = [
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
    accessorKey: "id",
    header: () => <div>ID</div>,
    cell: ({ row }) => <div>{row.getValue("id")}</div>,
  },
  {
    accessorKey: "email",
    header: ({ column }) => {
      return (
        <Button
          className="p-0"
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Email
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => <div>{row.getValue("email")}</div>,
  },
  {
    accessorKey: "actions",
    header: () => <div>Actions</div>,
    id: "actions",
    cell: ({ row }) => {
      const removeSubscriber = useMutation(api.subscribers.remove);
      const deleteSubscriber = async (id: string) => {
        try {
          await removeSubscriber({ id: id as any });
          toast.success("Subscriber deleted successfully");
        } catch {
          toast.error("Failed to delete Subscriber");
        }
      };

      return (
        <ThreeDotMenu
          id={row.getValue("id")}
          options={{ delete: true, edit: false, view: false }}
          onDelete={deleteSubscriber}
        />
      );
    },
  },
];
