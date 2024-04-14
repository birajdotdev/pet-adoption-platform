import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "../ui/button";
import { EllipsisVertical } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import service from "@/appwrite/config";
import { toast } from "react-toastify";

const ThreeDotMenu = ({ id }: { id: string }) => {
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
        <Link to={`${currentPath}/view/${id}`}>
          <DropdownMenuItem>View</DropdownMenuItem>
        </Link>
        <Link to={`${currentPath}/edit/${id}`}>
          <DropdownMenuItem>Edit</DropdownMenuItem>
        </Link>
        <DropdownMenuItem
          onClick={async () => {
            await service.deletePet(id);
            toast.success("Pet deleted successfully");
          }}
        >
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ThreeDotMenu;
