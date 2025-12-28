import React from "react";
import CreateCampaignForm from "@/components/organisms/CreateCampaignForm";
import PageTemplate from "@/components/templates/PageTemplate";
import FormHeader from "@/components/molecules/FormHeader";
import { redirect } from "next/navigation";

const CreateCampaignPage = () => {
  const handleBack = async () => {
    "use server";
    redirect("/campaigns");
  };

  return (
    <PageTemplate>
      <FormHeader
        handleBack={handleBack}
        subheaderprops={{
          subHeaderTitle: "Create New Campaign",
          buttonVisible: false,
        }}
      />
      <div className="pt-8 flex justify-center mt-0 bg-neutral-50 w-full">
        <div className="container mx-auto">
          <CreateCampaignForm />
        </div>
      </div>
    </PageTemplate>
  );
};

export default CreateCampaignPage;
