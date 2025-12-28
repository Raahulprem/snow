import SubHeader from "@/components/molecules/SubHeader";
import TabPageRender from "@/components/molecules/TabPageRender";
import PageTemplate from "@/components/templates/PageTemplate";
import { TAB_NAMES_ORGANISATION_PAGE } from "@/lib/constants";
import { redirect } from "next/navigation";
import { lazy } from "react";

const OrganisationPageContent = lazy(
  () => import("@/components/organisms/OrganisationPageContent")
);



const handleCreateorganisation = async () => {
  "use server";
  redirect("/organisations/create-new-org");
};

const Page = () => {

  const tabContents = {
  [TAB_NAMES_ORGANISATION_PAGE[0]]: <OrganisationPageContent />,
  [TAB_NAMES_ORGANISATION_PAGE[1]]: <div>Starred Tab content</div>,
  };

  return (
    <PageTemplate>
      <SubHeader
        subHeaderTitle="Welcome, OD Studio"
        buttonTitle="Create new organisation"
        buttonClick={handleCreateorganisation}
      />
      <TabPageRender tabContents={tabContents} />
    </PageTemplate>
  );
};

export default Page;
