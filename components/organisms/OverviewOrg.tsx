import React from "react";
import { Button } from "../atom/button";
import { Separator } from "../atom/separator";
import DetailsCell from "../molecules/DetailsCell";
import AvatarWithLabel from "../atom/AvatarWithLabel";
import MailBoxStatus from "../atom/MailBoxStatus";
import { EmailServiceProvider } from "@/lib/enums";

const OverviewOrg = ({
  description,
  handleRemoveOrganization,
  userName,
  esp,
  mailBoxStatus,
  activeCampaigns,
}: {
  description: string;
  handleRemoveOrganization: () => void;
  userName: string;
  esp: string;
  mailBoxStatus: string[];
  activeCampaigns: string[];
}) => {
  return (
    <div className="flex container mx-auto gap-8 h-dvh ml-6">
      <div className="flex flex-col w-3/4 gap-8">
        <div className="flex flex-col gap-3 ">
          <span>
            <h3 className="font-semibold">Description</h3>
          </span>
          <div className="border p-4 rounded-2xl bg-white shadow-md">
            {description}
          </div>
        </div>
        <div className="flex flex-col gap-4 border border-destructive p-4 rounded-2xl bg-white shadow-md">
          <span>
            <h3 className="font-semibold">Delete Org</h3>
          </span>
          <div>
            Removing your organization from from your account will delete all
            the mailboxes connected to it.
          </div>
          <div className="border-t-2 pt-4 flex justify-end">
            <Button variant="destructive" onClick={handleRemoveOrganization}>
              Remove Organization
            </Button>
          </div>
        </div>
      </div>
      <Separator orientation="vertical" className="h-96" />
      <div className="w-1/4 flex flex-col gap-6">
        <span>
          <h3 className="font-semibold">Details</h3>
        </span>
        <DetailsCell>
          <span>Created By</span>
          <AvatarWithLabel url="" label={userName} />
        </DetailsCell>
        <DetailsCell>
          <span>Email Service</span>
          <AvatarWithLabel
            url={EmailServiceProvider[esp as keyof typeof EmailServiceProvider]}
            label={esp}
          />
        </DetailsCell>
        <DetailsCell>
          <span>Mailbox Status</span>
          <MailBoxStatus mailBoxStatus={mailBoxStatus} />
        </DetailsCell>
        <DetailsCell>
          <span>Active Campaigns</span>
          {activeCampaigns.map((label, index) => {
            return <AvatarWithLabel key={index} url="" label={label} />;
          })}
        </DetailsCell>
      </div>
    </div>
  );
};

export default OverviewOrg;
