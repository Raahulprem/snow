import PageTemplate from "@/components/templates/PageTemplate";

// data
import SubHeader from "@/components/molecules/SubHeader";
import TabPageRender from "@/components/molecules/TabPageRender";
import { campaignColumns } from "@/config/campaignConfig";
import {
  CAMPAIGN_TABLE_PAGE_SIZE,
  TAB_NAMES_CAMPAIGN_PAGE,
} from "@/lib/constants";
import { redirect } from "next/navigation";
import { lazy } from "react";

const campaignListPageSize: number = CAMPAIGN_TABLE_PAGE_SIZE;
const CampaignPageContent = lazy(
  () => import("@/components/organisms/CampaignPageContent")
);

const CampaignPage = () => {

  const handleCreateCampaign = async () => {
    "use server";
    redirect("/campaigns/create");
  };

  const campaignTabContents = {
    [TAB_NAMES_CAMPAIGN_PAGE[0]]:  (
      <CampaignPageContent
        campaignColumns={campaignColumns}
        campaignListPageSize={campaignListPageSize}
      />
    ),
  };

  return (
    <PageTemplate>
      <SubHeader
        subHeaderTitle="Campaigns"
        buttonTitle="Create New Campaign"
        buttonClick={handleCreateCampaign}
      />
      <TabPageRender tabContents={campaignTabContents} />
    </PageTemplate>
  );
};

export default CampaignPage;
