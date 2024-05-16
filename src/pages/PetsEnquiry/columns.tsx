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
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ColumnDef } from "@tanstack/react-table";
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
    accessorKey: "id",
    header: () => <div>ID</div>,
    cell: ({ row }) => <div>{row.getValue("id")}</div>,
  },
  {
    accessorKey: "petOfInterest",
    header: () => <div>Pet of Interest</div>,
    cell: ({ row }) => {
      const id = row.getValue("petOfInterest");
      const { data } = useQuery({
        queryKey: ["petOfInterest", id],
        queryFn: async () =>
          await service.getPetImage(row?.getValue("petOfInterest")),
        refetchOnMount: true,
      });
      return (
        <Avatar>
          <AvatarImage loading="lazy" src={data} />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
      );
    },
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
      const queryClient = useQueryClient();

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
          id={row.getValue("id")}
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
