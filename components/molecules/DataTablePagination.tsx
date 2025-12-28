import { DataTable } from "@/components/molecules/DataTable"; // Import your DataTable component
import { TablePagination } from "@/components/molecules/TablePagination"; // Import your TablePagination component
import { PaginationState } from "@tanstack/react-table";

const DataTableWithPagination = <TData,>({
  data,
  columns,
  pagination,
  onPaginationChange,
  pageSize,
  onRowClick,
}: DataTableProps<TData>) => {
  return (
    <div className="container max-w-container">
      <DataTable
        columns={columns}
        data={data}
        pageSize={pageSize}
        pagination={pagination}
        onPaginationChange={onPaginationChange}
        onRowClick={onRowClick}
      />
      <div className="mt-5">
        <TablePagination
          pageIndex={pagination.pageIndex}
          pageCount={Math.ceil(data.length / pagination.pageSize)}
          canPreviousPage={pagination.pageIndex > 0}
          canNextPage={
            pagination.pageIndex <
            Math.ceil(data.length / pagination.pageSize) - 1
          }
          previousPage={() =>
            onPaginationChange((prev: PaginationState) => ({
              ...prev,
              pageIndex: prev.pageIndex - 1,
            }))
          }
          nextPage={() =>
            onPaginationChange((prev: PaginationState) => ({
              ...prev,
              pageIndex: prev.pageIndex + 1,
            }))
          }
          gotoPage={(page: number) =>
            onPaginationChange((prev: PaginationState) => ({
              ...prev,
              pageIndex: page,
            }))
          }
          pagesToShow={3}
        />
      </div>
    </div>
  );
};

export default DataTableWithPagination;
