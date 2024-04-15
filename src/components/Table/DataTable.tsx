import {
  ColumnDef,
  SortingState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { PlusIcon, Search, Trash2 } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import service from "@/appwrite/config";
import { toast } from "react-toastify";
import CustomButton from "../Buttons/CustomButton";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  addButton?: string;
  title: string;
}

export function DataTable<TData extends { id: string }, TValue>({
  columns,
  data,
  addButton,
  title,
}: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [globalFilters, setGlobalFilters] = useState("");
  const [rowSelection, setRowSelection] = useState({});

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onRowSelectionChange: setRowSelection,
    onGlobalFilterChange: setGlobalFilters,
    state: {
      sorting,
      rowSelection,
      globalFilter: globalFilters,
    },
  });

  const location = useLocation();
  const currentPath = location.pathname;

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
    <div className="flex flex-col bg-white px-4 rounded-xl shadow flex-1">
      <div className="flex justify-between items-center py-4">
        <h1 className="text-2xl font-semibold">{title}</h1>
        <div className="flex items-center gap-4">
          <div className="flex items-center border px-4 py-2 rounded-full gap-2">
            <Search size={18} color="gray" />
            <input
              placeholder="Search..."
              value={globalFilters || ""}
              onChange={(event) => setGlobalFilters(event.target.value)}
              className="max-w-xs outline-none text-sm h-full"
            />
          </div>
          {addButton && (
            <Link to={`${currentPath}/add`}>
              <Button className="flex gap-1">
                <PlusIcon size={18} />
                <span>{addButton}</span>
              </Button>
            </Link>
          )}
        </div>
      </div>
      <div
        style={{
          maxHeight: "calc(100vh - 336px)",
        }}
        className="rounded-md border overflow-y-auto relative"
      >
        <Table className="relative border-separate border-spacing-0">
          <TableHeader className="sticky top-0 left-0 z-[5]">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id} className="border-b bg-white">
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row, index) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      className={`${
                        index === table.getRowModel().rows.length - 1
                          ? "border-none"
                          : "border-b"
                      }`}
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex justify-between items-center">
        <div className="flex-1 text-sm text-muted-foreground flex items-center gap-2">
          <div>
            {table.getFilteredSelectedRowModel().rows.length} of{" "}
            {table.getFilteredRowModel().rows.length} row(s) selected.
          </div>
          {table.getFilteredSelectedRowModel().rows.length > 0 && (
            <CustomButton
              variant="ghost"
              className="!h-8 !w-8 p-0"
              onClick={() => {
                table.getFilteredSelectedRowModel().rows.map((row) => {
                  deletePet(row.original.id);
                });
              }}
              icon={<Trash2 size={18} />}
              text=""
              isLoading={isPending}
            />
          )}
        </div>
        <div className="flex items-center justify-end space-x-2 py-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
