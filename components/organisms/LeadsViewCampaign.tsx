import { useCampaignStore } from "@/store/campaignStore";
import { PaginationState } from "@tanstack/react-table";
import { useEffect, useState } from "react";
import DataTableWithPagination from "../molecules/DataTablePagination";
import Spinner from "../atom/spinnerLoader";

const LeadsViewCampaign = () => {
  const { leadsList, loadLeads, selectedCampaignId, leadsColumns, isLoading } =
    useCampaignStore();
  const LeadListPageSize = 10;

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: LeadListPageSize,
  });

  useEffect(() => {
    loadLeads(selectedCampaignId);
  }, [selectedCampaignId, loadLeads]);

  if (isLoading) {
    return <Spinner />;
  }
  return (
    <DataTableWithPagination
      columns={leadsColumns}
      data={leadsList}
      pageSize={LeadListPageSize}
      pagination={pagination}
      onPaginationChange={setPagination}
    />
  );
};

export default LeadsViewCampaign;
