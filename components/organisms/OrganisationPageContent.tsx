"use client";
import { useOrganisationStore } from "@/store/organisationStore";
import OrganisationCard from "../molecules/OrganisationCard";
import { useEffect } from "react";
import Spinner from "../atom/spinnerLoader";

const OrganisationPageContent = () => {
  const { organisationList, loadAllOrg, isLoading } = useOrganisationStore();

  useEffect(() => {
    loadAllOrg();
  }, [loadAllOrg]);

  if (isLoading) {
    return <Spinner />;
  }
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 xl:grid-cols-3 2xl:grid-cols-4 max-w-screen-2xl ">
      {organisationList.map((organisation, index) => {
        return (
          <div key={index} className="flex justify-start">
            <OrganisationCard {...organisation} />
          </div>
        );
      })}
    </div>
  );
};

export default OrganisationPageContent;
