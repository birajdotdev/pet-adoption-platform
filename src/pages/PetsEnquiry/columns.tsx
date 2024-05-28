import service from "@/appwrite/config";
import ThreeDotMenu from "@/components/DropDown/ThreeDotMenu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectItem,
  SelectTrigger,
  SelectContent,
} from "@/components/ui/select";
import useEmail from "@/hooks/useEmail";
import petEnquiryStatusTemplate from "@/templates/petEnquiryStatusTemplate";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ColumnDef } from "@tanstack/react-table";
import { useState } from "react";
import { toast } from "react-toastify";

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
      const { data } = useQuery({
        queryKey: ["petOfInterest", id],
        queryFn: async () =>
          await service.getPetImage(row?.getValue("petOfInterest")),
        refetchOnMount: true,
      });
      return (
        <div className="w-full flex justify-center">
          <Avatar>
            <AvatarImage loading="lazy" src={data} />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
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
      const queryClient = useQueryClient();

      const [status, setStatus] = useState<string>(row.getValue("status"));

      const { data: petName } = useQuery({
        queryKey: ["petName", row.getValue("petOfInterest")],
        queryFn: async () => service.getPetName(row.getValue("petOfInterest")),
        refetchOnMount: true,
      });

      const { sendEmail } = useEmail({
        email: row.getValue("email"),
        subject:
          status === "approved"
            ? "Pet Enquiry Approved"
            : "Pet Enquiry Rejected",
        body: petEnquiryStatusTemplate({
          name: row.getValue("name"),
          status: status,
          petName: petName,
        }),
      });

      const { mutate: updateStatusMn } = useMutation({
        mutationFn: ({ id, status }: { id: string; status: string }) =>
          updateStatus(id, status),
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: ["petsEnquiry"] });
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
          await service.updatePetEnquiryStatus(id, status);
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

      const { mutate: deleteEnquiryMn } = useMutation({
        mutationFn: (id: string) => service.deletePetEnquiry(id),
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: ["petsEnquiry"] });
          toast.success("Pet Enquiry deleted successfully");
        },
        onError: () => {
          toast.error("Failed to delete pet enquiry");
        },
      });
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
