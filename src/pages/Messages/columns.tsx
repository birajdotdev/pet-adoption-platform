import ThreeDotMenu from "@/components/DropDown/ThreeDotMenu";
import { Checkbox } from "@/components/ui/checkbox";
import { useMutation } from "convex/react";
import { ColumnDef } from "@tanstack/react-table";
import { toast } from "react-toastify";
import { api } from "@/convex/_generated/api";

export type MessageType = {
  id: string;
  name: string;
  email: string;
  message: string;
};

export const columns: ColumnDef<MessageType>[] = [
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
    accessorKey: "message",
    header: () => <div>Message</div>,
    cell: ({ row }) => (
      <div className="overflow-ellipsis overflow-hidden max-w-52 whitespace-nowrap">
        {row.getValue("message")}
      </div>
    ),
  },
  {
    accessorKey: "actions",
    header: () => <div>Actions</div>,
    id: "actions",
    cell: ({ row }) => {
      const deleteMessage = useMutation(api.contacts.remove);
      const deleteMessageMn = async (id: string) => {
        try {
          await deleteMessage({ id: id as any });
          toast.success("Message deleted successfully");
        } catch {
          toast.error("Failed to delete message");
        }
      };

      return (
        <ThreeDotMenu
          id={row.getValue("id")}
          options={{ edit: false, view: true, delete: true }}
          onDelete={deleteMessageMn}
        />
      );
    },
  },
];
