import service from "@/appwrite/config";
import ThreeDotMenu from "@/components/DropDown/ThreeDotMenu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown} from "lucide-react";
import { useState } from "react";
import { toast } from "react-toastify";
import { Badge } from "@/components/ui/badge";

export type PetType = {
  id: string;
  img: string;
  name: string;
  breed: string;
  sex: string;
  location: string;
  health: string;
  age: string;
};

export const columns: ColumnDef<PetType>[] = [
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
    accessorKey: "img",
    header: () => <div>Image</div>,
    cell: ({ row }) => (
      <Avatar>
        <AvatarImage loading="lazy" src={row.getValue("img")} />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
    ),
  }, 
  {
    accessorKey: "name",
    header: ({ column }) => {
      return (
        <Button
          className="p-0"
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Name
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => <div>{row.getValue("name")}</div>,
  },
  {
    accessorKey: "breed",
    header: () => <div>Breed</div>,
    cell: ({ row }) => <div>{row.getValue("breed")}</div>,
  },
  {
    accessorKey: "sex",
    header: () => <div>Sex</div>,
    cell: ({ row }) => <div>{row.getValue("sex")}</div>,
  },
  {
    accessorKey: "location",
    header: () => <div>Location</div>,
    cell: ({ row }) => <div>{row.getValue("location")}</div>,
  },
  {
    accessorKey: "health",
    header: () => <div>Health</div>,
    cell: ({ row }) => <div>{row.getValue("health")}</div>,
  },
  {
    accessorKey: "age",
    header: () => <div>Age</div>,
    cell: ({ row }) => <div>{row.getValue("age")}</div>,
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
    cell: ({ row }) => {
      const queryClient = useQueryClient();

      const { mutate: deletePet, isPending } = useMutation({
        mutationFn: (id: string) => service.deletePet(id),
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: ["pets"] });
          toast.success("Pet deleted successfully");
        },
        onError: () => {
          toast.error("Failed to delete pet");
        },
      });
      return (
        <ThreeDotMenu
          onDelete={deletePet}
          isPending={isPending}
          id={row.getValue("id")}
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
