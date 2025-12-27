import { CampaignStatus } from "./enums";

export const TAB_NAMES_ORGANISATION_PAGE = ["At a Glance", "Starred"];
export const TAB_NAMES_CAMPAIGN_PAGE = ["Active", "Snoozed"];

export const SHOW_HEADER = ["/organisations", "/campaigns", "/settings"];

export const CAMPAIGN_TABLE_PAGE_SIZE: number = 10;
export const MAILBOX_TABLE_PAGE_SIZE: number = 10;

export const CampaignStatusDetails: Record<CampaignStatus, { statusColor: string; statusText: string }> = {
    [CampaignStatus.Success]: {
      statusColor: "bg-green-500",
      statusText: "SUCCESS",
    },
    [CampaignStatus.Pending]: {
      statusColor: "bg-orange-500",
      statusText: "PENDING",
    },
    [CampaignStatus.Error]: {
      statusColor: "bg-red-500",
      statusText: "ERROR",
    },
    [CampaignStatus.InProgress]: {
      statusColor: "bg-blue-500",
      statusText: "IN-PROGRESS",
    },
  };

  export const organisationOptions = [
    { label: "Org 1", value: "org1" },
    { label: "Org 2", value: "org2" },
    { label: "Org 3", value: "org3" },
  ];

  export const followUpOptions = [
    { label: "Daily", value: "daily" },
    { label: "Weekly", value: "weekly" },
    { label: "Monthly", value: "monthly" },
  ];
  
export const TAB_NAMES_VIEW_PAGE = ["Overview", "Mailboxes"];

export const TAB_NAMES_CAMPAIGN_VIEW_PAGE = ["Overview", "Analytics", "Leads", "Stages"]

// Validation schema for CSV email validation
export const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
