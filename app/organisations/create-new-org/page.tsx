import FormHeader from "@/components/molecules/FormHeader";
import CreateNewOrgForm from "@/components/organisms/CreateNewOrgForm";
import PageTemplate from "@/components/templates/PageTemplate";
import { redirect } from "next/navigation";

const handleBack = async () => {
  "use server";
  redirect("/organisations");
};

const Page = () => {
  return (
    <PageTemplate>
      <FormHeader
        handleBack={handleBack}
        subheaderprops={{
          subHeaderTitle: "Create New Organization",
          buttonVisible: false,
        }}
      />
      <CreateNewOrgForm />
    </PageTemplate>
  );
};

export default Page;
