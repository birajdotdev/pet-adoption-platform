import service from "@/appwrite/config";
import ThreeDotMenu from "@/components/DropDown/ThreeDotMenu";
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
import { ArrowUpDown } from "lucide-react";
import { toast } from "react-toastify";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import useEmail from "@/hooks/useEmail";
import donatedPetStatusTemplate from "@/templates/donatedPetStatusTemplate";

export type PetType = {
  id: string;
  name: string;
  breed: string;
  sex: string;
  location: string;
  health: string;
  age: string;
  donorName: string;
  donorEmail: string;
  status: string;
  donatedDate: string;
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
    accessorKey: "age",
    header: () => <div>Age</div>,
    cell: ({ row }) => <div>{row.getValue("age")}</div>,
  },
  {
    accessorKey: "donorName",
    header: () => <div>Donor</div>,
    cell: ({ row }) => <div>{row.getValue("donorName")}</div>,
  },
  {
    accessorKey: "status",
    header: () => <div>Status</div>,
    cell: ({ row }) => {
      const queryClient = useQueryClient();

      const [status, setStatus] = useState<string>(row.getValue("status"));

      const { sendEmail } = useEmail({
        email: row.original.donorEmail,
        subject:
          status === "approved"
            ? `Donation of ${row.original.name} Approved`
            : `Donation of ${row.original.name} Rejected`,
        body: donatedPetStatusTemplate({
          status: status,
          petName: row.original.name,
          donorName: row.original.donorName,
          donationDate: row.original.donatedDate,
        }),
      });

      const { mutate: updateStatusMn } = useMutation({
        mutationFn: ({ id, status }: { id: string; status: string }) =>
          updateStatus(id, status),
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: ["donatedPets"] });
          toast.success("Status updated successfully");
        },
        onError: () => {
          toast.error("Failed to update status");
        },
        onSettled: () => {
          if (status !== "pending") sendEmail();
        },
      });

      const updateStatus = async (id: string, status: string) => {
        try {
          await service.updateDonatedPetStatus(id, status);
          return;
        } catch (err) {
          console.log(err);
        }
      };

      return (
        <Select
          onValueChange={(value) => {
            updateStatusMn({ id: row.original.id, status: value as string });
            setStatus(value);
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

      const { mutate: deleteDonatedPetMn, isPending } = useMutation({
        mutationFn: (id: string) => service.deleteDonatedPet(id),
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: ["donatedPets"] });
          toast.success(" Donated Pet deleted successfully");
        },
        onError: () => {
          toast.error("Failed to delete donated pet");
        },
      });
      return (
        <ThreeDotMenu
          onDelete={deleteDonatedPetMn}
          isPending={isPending}
          id={row.original.id}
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
