import { mailBoxColumn } from "@/types/organisationsPage";
import { ColumnDef } from "@tanstack/react-table";
import { useEffect, useState } from "react";
import { PaginationState } from "@tanstack/table-core";
import DataTableWithPagination from "../molecules/DataTablePagination";
import { fetchMailboxesByOrgId } from "@/services/mailboxService";
import Spinner from "../atom/spinnerLoader";

const MailboxView = ({
  orgId,
  mailboxColumns,
  mailboxListPageSize,
  esp,
}: {
  orgId: string;
  mailboxColumns: ColumnDef<mailBoxColumn>[];
  mailboxListPageSize: number;
  esp: string;
}) => {
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: mailboxListPageSize,
  });
  const [mailboxData, setMailboxData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const response = await fetchMailboxesByOrgId(orgId);
      if (response.status === 200) {
        const transformedMailboxData = response.data.map((item: never[]) => ({
          ...item,
          esp: esp,
        }));
        setMailboxData(transformedMailboxData);
      }
      setIsLoading(false);
    })();
  }, [orgId]);

  if (isLoading) {
    return <Spinner />;
  }
  return (
    <div className="container mx-auto p-0">
      <DataTableWithPagination
        data={mailboxData}
        columns={mailboxColumns}
        pagination={pagination}
        onPaginationChange={setPagination}
        pageSize={mailboxListPageSize}
      />
    </div>
  );
};

export default MailboxView;
