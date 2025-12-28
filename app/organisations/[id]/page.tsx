"use client";
import Spinner from "@/components/atom/spinnerLoader";
import FormHeader from "@/components/molecules/FormHeader";
import TabPageRender from "@/components/molecules/TabPageRender";
import PageTemplate from "@/components/templates/PageTemplate";
import { mailboxColumnsConfig } from "@/config/mailBoxConfig";
import { MAILBOX_TABLE_PAGE_SIZE, TAB_NAMES_VIEW_PAGE } from "@/lib/constants";
import { useOrganisationStore } from "@/store/organisationStore";
import { activeCampaigns, mailBoxStatus } from "@/utils/OrganisationsData";
import { useParams, usePathname, useRouter } from "next/navigation";
import { lazy, useEffect } from "react";

const OverviewOrg = lazy(() => import("@/components/organisms/OverviewOrg"));
const MailboxView = lazy(() => import("@/components/organisms/MailboxView"));

const Page = () => {
  const { organisationById, loadOrgById, isLoading } = useOrganisationStore();

  const Params = useParams();
  const router = useRouter();
  const PathName = usePathname();
  const id = Number(Params["id"]);
  console.log(organisationById);
  console.log(Params);

  // const { name, description } = organisationById;

  useEffect(() => {
    console.log(Params["id"], "id");
    if (Params["id"]) {
      loadOrgById(Params["id"] as string);
    }
  }, [id, loadOrgById, Params]);

  const handleRemoveOrganization = () => {
    console.log("Deleting organization... : ");
  };

  const viewMailBox = (id: number) => {
    router.push(`${PathName}/view-mail-box/${id}`);
  };

  const tabContents = {
    [TAB_NAMES_VIEW_PAGE[0]]: (
      <OverviewOrg
        userName={organisationById.name}
        description={organisationById.description}
        handleRemoveOrganization={handleRemoveOrganization}
        esp={organisationById.mailBoxType}
        mailBoxStatus={mailBoxStatus}
        activeCampaigns={activeCampaigns}
      />
    ),
    [TAB_NAMES_VIEW_PAGE[1]]: (
      <MailboxView
        mailboxColumns={mailboxColumnsConfig(viewMailBox)}
        esp={organisationById.mailBoxType}
        orgId={Params["id"] as string}
        mailboxListPageSize={MAILBOX_TABLE_PAGE_SIZE}
      />
    ),
  };

  const handleBack = () => {
    router.push("/organisations");
  };

  const createNewMailBox = () => {
    console.log("create new mail box");
  };

  if (isLoading) {
    return <Spinner />;
  }

  return (
    <PageTemplate>
      <FormHeader
        subheaderprops={{
          subHeaderTitle: organisationById.name,
          buttonTitle: "Create new mailbox",
          buttonClick: () => createNewMailBox(),
        }}
        handleBack={handleBack}
      />

      <TabPageRender tabContents={tabContents} />
    </PageTemplate>
  );
};

export default Page;
