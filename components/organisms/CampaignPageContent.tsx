"use client";
import DataTableWithPagination from "@/components/molecules/DataTablePagination";
import { useCampaignStore } from "@/store/campaignStore";
import { CampaignPageContentProps } from "@/types/campaign";
import { PaginationState } from "@tanstack/table-core";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Spinner from "../atom/spinnerLoader";

const CampaignPageContent = ({
  campaignColumns,
  campaignListPageSize,
}: CampaignPageContentProps) => {
  const { campaignList, loadCampaigns, loadCampaignDetails, isLoading } =
    useCampaignStore();

  const router = useRouter();

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: campaignListPageSize,
  });

  const handleCampaignRowClick = (id: string) => {
    loadCampaignDetails(id);
    router.push(`campaigns/${id}`);
  };

  useEffect(() => {
    loadCampaigns();
  }, [loadCampaigns]);

  if (isLoading) {
    return <Spinner />;
  }

  return (
    <div className="container mx-auto max-w-container">
      <DataTableWithPagination
        data={campaignList}
        columns={campaignColumns}
        pagination={pagination}
        onPaginationChange={setPagination}
        pageSize={campaignListPageSize}
        onRowClick={handleCampaignRowClick}
      />
    </div>
  );
};

export default CampaignPageContent;
