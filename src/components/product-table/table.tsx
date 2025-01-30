"use client";

// import * as React from "react";
import { useEffect, useMemo, useState } from "react";
import {
  ColumnDef,
  ColumnFiltersState,
  OnChangeFn,
  PaginationState,
  VisibilityState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { ChevronDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Product } from "./column";
import { Skeleton } from "../ui/skeleton";
import { useDebounce } from "@uidotdev/usehooks";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  paginationData: {
    hasNextPage?: boolean;
    hasPreviousPage?: boolean;
  };
  searchText?: string;
  actions: {
    labelAction: (value: Product) => void;
    bulkLabelAction: (value: Product[]) => void;
    onPageChange: (direction: "NEXT" | "PREV") => void;
    updateSearchText: (value: string) => void;
  };
  isLoading: boolean;
}

export function DataTable<TData, TValue>({
  columns,
  data,
  actions,
  isLoading,
  paginationData,
  searchText: containerSearchText,
}: DataTableProps<TData, TValue>) {
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = useState({});
  const [searchText, setSearchText] = useState("");
  const debouncedSearchText = useDebounce(searchText, 1000);

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });

  const tableData = useMemo(
    () => (isLoading ? Array(10).fill({}) : data),
    [isLoading, data]
  );
  const tableColumns = useMemo(
    () =>
      isLoading
        ? columns.map((column) => ({
            ...column,
            cell: () => <Skeleton className="h-4 my-2" />,
          }))
        : columns,
    [isLoading, columns]
  );

  const onPaginationChange: OnChangeFn<PaginationState> = (updater) => {
    if (typeof updater !== "function") return;
    clearSelection();
    const newState = updater(table.getState().pagination);
    const direction =
      newState.pageIndex > table.getState().pagination.pageIndex
        ? "NEXT"
        : "PREV";
    setPagination(newState);
    actions.onPageChange(direction);
  };

  useEffect(() => {
    if (containerSearchText !== debouncedSearchText) {
      actions.updateSearchText(debouncedSearchText);
    }
  }, [debouncedSearchText, actions, containerSearchText]);

  const table = useReactTable({
    data: tableData,
    columns: tableColumns,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    manualPagination: true,
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    onPaginationChange: onPaginationChange,
    enableRowSelection: (row) => row.original.barcode,
    meta: {
      labelAction: actions.labelAction,
    },
    state: {
      columnFilters,
      columnVisibility,
      rowSelection,
      pagination,
    },
  });

  const clearSelection = () => {
    table.toggleAllPageRowsSelected(false);
  };

  return (
    <div className="w-full mt-4">
      <div className="flex items-center justify-between my-2 space-x-2">
        <div className="flex space-x-2">
          <Input
            type="text"
            placeholder="Search by Title or Sku..."
            className="min-w-80"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
        </div>
        <div className="flex space-x-2 items-center">
          <Button
            size="sm"
            disabled={table.getSelectedRowModel().rows.length === 0}
            onClick={() => {
              const data: Product[] = table
                .getSelectedRowModel()
                .rows.map((row) => {
                  return {
                    id: "test",
                    title: row.getValue("title"),
                    color: row.getValue("color"),
                    sku: row.getValue("sku"),
                    price: row.getValue("price"),
                    barcode: row.getValue("barcode"),
                  };
                });
              actions.bulkLabelAction(data);
            }}
          >
            Bulk Label Generate
          </Button>
          <Button
            variant="secondary"
            onClick={clearSelection}
            disabled={table.getSelectedRowModel().rows.length === 0}
            size="sm"
          >
            Clear
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                Columns <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {table
                .getAllColumns()
                .filter((column) => column.getCanHide())
                .map((column) => {
                  return (
                    <DropdownMenuCheckboxItem
                      key={column.id}
                      className="capitalize"
                      checked={column.getIsVisible()}
                      onCheckedChange={(value) =>
                        column.toggleVisibility(!!value)
                      }
                    >
                      {column.id}
                    </DropdownMenuCheckboxItem>
                  );
                })}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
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
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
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
      <div className="flex items-center justify-end space-x-2 py-4">
        <div className="text-muted-foreground flex-1 text-sm">
          {table.getFilteredSelectedRowModel().rows.length} of{" "}
          {table.getFilteredRowModel().rows.length} row(s) selected.
        </div>
        <div className="space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!paginationData.hasPreviousPage}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!paginationData.hasNextPage}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
