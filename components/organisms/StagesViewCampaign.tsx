import React, { useEffect, useState } from "react";
import ReadOnlyEditorsList from "../molecules/ReadOnlyEditorList";
import { useCampaignStore } from "@/store/campaignStore";
import { EmailContext } from "@/types/campaign";
import Spinner from "../atom/spinnerLoader";

const StagesViewCampaign = () => {
  const { emailContexts, loadEmailContexts, selectedCampaignId, isLoading } =
    useCampaignStore();
  const [editorValues, setEditorValues] = useState<string[]>([]);

  // const editorValues = [
  //     'Markdown content for editor 1',
  //     'Markdown content for editor 2',
  //     'Markdown content for editor 3'
  // ];

  useEffect(() => {
    // Load email contexts for the selected campaign
    loadEmailContexts(selectedCampaignId);
  }, [loadEmailContexts, selectedCampaignId]);

  useEffect(() => {
    // Map over emailContexts and set only the 'context' values to editorValues
    if (emailContexts) {
      const contexts = emailContexts.map(
        (email: EmailContext) => email?.context
      );
      setEditorValues(contexts);
    }
  }, [emailContexts]);

  console.log(emailContexts);

  if (isLoading) {
    return <Spinner />;
  }
  return (
    <div className="container max-w-container">
      <ReadOnlyEditorsList valuesArray={editorValues} />
    </div>
  );
};

export default StagesViewCampaign;
