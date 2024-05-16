import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { EllipsisVertical, FileText, Pencil, Trash2 } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { DialogTrigger } from "../ui/dialog";
import { Button } from "../ui/button";

const ThreeDotMenu = ({
  id,
  options = { view: true, edit: true, delete: true },
  onDelete,
  isPending,
}: {
  id: string;
  options?: { view: boolean; edit: boolean; delete: boolean };
  onDelete: (id: string) => void;
  isPending?: boolean;
}) => {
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
          <Link to={`${currentPath}/view/${id}`}>
            <DropdownMenuItem className="flex gap-1">
              <FileText className="h-4 w-4" />
              <span>View</span>
            </DropdownMenuItem>
          </Link>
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
              onDelete(id);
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
