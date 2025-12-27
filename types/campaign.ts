import { ColumnDef } from "@tanstack/react-table";
// import { z } from "zod";

// General Types (Basic)
export interface Campaign {
  id: string;
  name: string;
  esp: string; // Enum: google or outlook
  status: string;
  companyName: string;
  followUpFrequency: string;
  category: string;
  mailboxCount: string;
  mailBoxType: string;
  orgName: string;
}

export interface CampaignDetails {
  id?: string;
  orgId?: string;
  name?: string;
  companyName?: string;
  followUpFrequency?: string;
  noOfRounds?: number;
  dailyNoOfSchedules?: number;
  mailsPerSchedule?: number;
  gapBetweenSchedule?: number;
  startDate?: string; // assuming time format as "HH:MM:SS"
  endDate?: string; // assuming time format as "HH:MM:SS"
  status?: string;
  createdAt?: string; // ISO date string
  updatedAt?: string; // ISO date string
  mailboxCount?: number;
  mailBoxType?: string;
  orgName?: string;
}

export interface OrganisationSelectOptions {
  label: string;
  value: string;
}

export interface LeadList {
  campaignId: string;
  leadList: LeadsItem[];
}

export interface LeadsItem {
  email: string;
  name: string;
  meta: { [x: string]: string };
}

export interface Leads {
  email: string;
  name: string;
  [key: string]: string; // All dynamic fields should have string values
}

export interface Stages {
  stageNumber: number;
  content: string;
}

export interface NewCampaign {
  campaignName: string;
  OrganisationName: string;
  campaignSubject: string;
  followUpFrequency: string;
  noOfRounds: number;
  gapBetweenRounds: number;
  startTime: string;
  endTime: string;
  emailsPerRound: number;
  leads: Leads[];
  stages: Stages[];
}

// Prop Types
export interface CampaignPageContentProps {
  campaignColumns: ColumnDef<Campaign>[];
  campaignListPageSize: number;
}

export interface EmailContext {
  id: string;
  campaignId: string;
  context: string;
  mailStage: number;
  createdAt: string;
  updatedAt: string;
}
