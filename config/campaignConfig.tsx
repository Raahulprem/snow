"use client";
import { AvatarStack } from "@/components/molecules/AvatarStack"; // Import AvatarStack
import { CampaignStatusDetails } from "@/lib/constants";
import { CampaignStatus, EmailServiceProvider } from "@/lib/enums";
import { cn } from "@/lib/utils";
import { Campaign, Leads } from "@/types/campaign";
import { ColumnDef } from "@tanstack/react-table";
import Image from "next/image";

import { z } from "zod";

const CampaignNameCell: React.FC<{ row: { original: Campaign } }> = ({
  row,
}) => {
  const { name, mailBoxType } = row.original;
  const logoSrc =
    mailBoxType === "GOOGLE"
      ? EmailServiceProvider.GOOGLE
      : mailBoxType === "OUTLOOK"
      ? EmailServiceProvider.OUTLOOK
      : ""; // Fallback in case of an unrecognized provider

  return (
    <div className="flex items-center">
      <Image
        width={20}
        height={20}
        src={logoSrc}
        alt={mailBoxType}
        className="mr-2"
      />
      <span>{name}</span>
    </div>
  );
};

const StatusDisplayCell: React.FC<{ row: { original: Campaign } }> = ({
  row,
}) => {
  const status = row.original.status as CampaignStatus;

  const statusDetails = CampaignStatusDetails[status] || {
    statusColor: "bg-gray-500", // Fallback color for unknown statuses
    statusText: "Unknown", // Fallback text
  };

  return (
    <div className="flex items-center">
      <span
        className={cn(
          "w-2 h-2 inline-block rounded-full mr-2 bg-red-600",
          statusDetails.statusColor
        )}
      ></span>
      <span>{statusDetails.statusText}</span>
    </div>
  );
};

// Update the columns to use AvatarStack for the mailboxes
export const campaignColumns: ColumnDef<Campaign>[] = [
  {
    accessorKey: "name",
    header: "Campaign Name",
    cell: CampaignNameCell,
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: StatusDisplayCell,
  },
  {
    accessorKey: "orgName",
    header: "Organization",
  },
  {
    accessorKey: "followUpFrequency",
    header: "Frequency",
  },
  {
    accessorKey: "category",
    header: "Category",
    cell: ({ row }) => row.original.category || "Other", // Provide default value here
  },
  {
    accessorKey: "mailboxes",
    header: "Mailboxes",
    cell: ({ row }) => (
      <AvatarStack userCount={Number(row.original.mailboxCount)} />
    ), // Use AvatarStack here
  },
];

// create campaign form schema
// const MAX_FILE_SIZE = 1 * 1024 * 1024; // 1MB
// const ACCEPTED_FILE_TYPES = ["text/csv"];

export const CampaignFormSchema = z.object({
  campaignName: z
    .string()
    .min(2, "Campaign Name must be at least 2 characters."),
  organisationId: z.string().min(1, "Please select an organisation."),
  campaignSubject: z
    .string()
    .min(5, "Campaign Subject must be at least 5 characters."),
  followUpFrequency: z
    .string()
    .nonempty("Please select a follow-up frequency."),
  numberOfRounds: z.coerce.number().min(1, "Must be at least 1 round."),
  gapBetweenRounds: z.coerce.number().min(1, "Must be at least 1 day."),
  startTime: z.string().nonempty("Start time is required."),
  endTime: z.string().nonempty("End time is required."),
  emailsPerRound: z.coerce
    .number()
    .min(1, "Must send at least 1 email per round."),
  leadsFile: z
    .custom<FileList>((files) => files && files.length > 0, {
      message: "Please upload a file",
    })
    .refine((files) => files && files[0]?.size <= 1 * 1024 * 1024, {
      message: "Max file size is 1MB.",
    })
    .refine((files) => files[0]?.type === "text/csv", {
      message: "Only CSV files are allowed.",
    }),
  emailTemplates: z
    .array(
      z.object({
        content: z.string().nonempty("Email content is required"),
      })
    )
    .min(1, "At least one email template is required"),
});

// Function to generate dynamic columns based on API data
export const generateDynamicColumns = (data: Leads[]): ColumnDef<Leads>[] => {
  if (!data || data.length === 0) return []; // Handle empty data

  const columnKeys = Object.keys(data[0]);

  const dynamicColumns: ColumnDef<Leads>[] = columnKeys.map((key) => ({
    accessorKey: key,
    header: key.charAt(0).toUpperCase() + key.slice(1), // Capitalize header
  }));

  return dynamicColumns; // Return dynamic columns array
};
