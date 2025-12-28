"use client";
import Spinner from "@/components/atom/spinnerLoader";
import FormHeader from "@/components/molecules/FormHeader";
import TabPageRender from "@/components/molecules/TabPageRender";
import AnalyticsViewCampaign from "@/components/organisms/AnalyticsViewCampaign";
import LeadsViewCampaign from "@/components/organisms/LeadsViewCampaign";
import OverviewCampaign from "@/components/organisms/OverviewCampaign";
import StagesViewCampaign from "@/components/organisms/StagesViewCampaign";
import PageTemplate from "@/components/templates/PageTemplate";
import { TAB_NAMES_CAMPAIGN_VIEW_PAGE } from "@/lib/constants";
import { startCampaign } from "@/services/campaignServices";
import { useCampaignStore } from "@/store/campaignStore";
import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";

const CampaignViewPage = () => {
  const Params = useParams();
  const router = useRouter();
  const id = Params["id"] as string;

  const {
    selectedCampaign,
    setSelectedCampaignId,
    loadCampaignDetails,
    isLoading,
  } = useCampaignStore();

  const campaignViewTabContents = {
    [TAB_NAMES_CAMPAIGN_VIEW_PAGE[0]]: selectedCampaign ? (
      <OverviewCampaign {...selectedCampaign} />
    ) : (
      <Spinner />
    ),
    [TAB_NAMES_CAMPAIGN_VIEW_PAGE[1]]: <AnalyticsViewCampaign />,
    [TAB_NAMES_CAMPAIGN_VIEW_PAGE[2]]: <LeadsViewCampaign />,
    [TAB_NAMES_CAMPAIGN_VIEW_PAGE[3]]: <StagesViewCampaign />,
  };

  const handleBack = () => {
    router.push("/campaigns");
  };

  useEffect(() => {
    console.log("inside use effect:", id);

    setSelectedCampaignId(id);
    loadCampaignDetails(id);
  }, [setSelectedCampaignId, loadCampaignDetails, id]);

  const runCampaign = async () => {
    const response = await startCampaign(id as string);
    console.log(response.status);
    console.log(response.data);
    // if (response.status === 200) {
    //   alert("cad");
    //   toasts({id: "",
    //     title: "Success",
    //     description: "",

    //   });
    // } else {
    //   toast({ title: "New Message", description: "You have a new message." });
    // }
  };

  return (
    <PageTemplate>
      <FormHeader
        handleBack={handleBack}
        subheaderprops={{
          subHeaderTitle: (isLoading
            ? "...loading"
            : selectedCampaign
            ? selectedCampaign.name
            : "Campaign Not Found") as string,
          buttonVisible: true,
          buttonTitle: "Run Campaign",
          buttonClick: () => runCampaign(),
        }}
      />
      <TabPageRender tabContents={campaignViewTabContents} />
    </PageTemplate>
  );
};

export default CampaignViewPage;
