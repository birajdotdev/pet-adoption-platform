import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "../ui/button";
import { EllipsisVertical, FileText, Pencil, Trash2 } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import service from "@/appwrite/config";
import { toast } from "react-toastify";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { DialogTrigger } from "../ui/dialog";

const ThreeDotMenu = ({
  id,
  options = { view: true, edit: true, delete: true },
}: {
  id: string;
  options?: { view: boolean; edit: boolean; delete: boolean };
}) => {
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

  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-8 w-8 p-0">
          <span className="sr-only">Open menu</span>
          <EllipsisVertical className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {options.view && (
          <DialogTrigger asChild>
            <DropdownMenuItem className="flex gap-1">
              <FileText className="h-4 w-4" />
              <span>View</span>
            </DropdownMenuItem>
          </DialogTrigger>
        )}
        {options.edit && (
          <Link to={`${currentPath}/edit/${id}`}>
            <DropdownMenuItem className="flex gap-1">
              <Pencil className="h-4 w-4" />
              <span>Edit</span>
            </DropdownMenuItem>
          </Link>
        )}
        {options.delete && (
          <DropdownMenuItem
            className="flex gap-1"
            onClick={() => {
              deletePet(id);
            }}
          >
            {isPending ? (
              "Deleting..."
            ) : (
              <>
                <Trash2 className="h-4 w-4" />
                <span>Delete</span>
              </>
            )}
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ThreeDotMenu;
