"use client";

import { Button } from "@/components/atom/button";
import { Form, FormField } from "@/components/atom/form";
import InputFormField from "@/components/molecules/InputFromField";
import SelectFormField from "@/components/molecules/SelectFormField"; // Assuming the SelectField component is ready
import TextAreaFormField from "@/components/molecules/TextAreaFormField";
import ToggleGroupFromField from "@/components/molecules/ToggleGroupFormField";
import { emailRegex, followUpOptions } from "@/lib/constants";
import { zodResolver } from "@hookform/resolvers/zod";
import { useFieldArray, useForm } from "react-hook-form";
import { z } from "zod";

import { Plus, X } from "lucide-react";
// Zod schema
import { CampaignFormSchema } from "@/config/campaignConfig";
import RichTextEditorFormField from "../molecules/RichTextEditorFormField";

import { cleanEmailContent, handleCsvUpload } from "@/lib/helpers";
import { useEffect, useState } from "react";

import { useOrganisationStore } from "@/store/organisationStore";
import { Badge } from "../atom/badge";

import {
  createCampaign,
  createEmailContexts,
  createLeadslist,
} from "@/services/campaignServices";
import { Leads, OrganisationSelectOptions } from "@/types/campaign";
import { useRouter } from "next/navigation";

const CreateCampaignForm = () => {
  const router = useRouter();

  const { organisationList, loadAllOrg } = useOrganisationStore();

  const [organisationOptions, setOrganisationOptions] = useState<
    OrganisationSelectOptions[]
  >([]);

  const form = useForm<z.infer<typeof CampaignFormSchema>>({
    resolver: zodResolver(CampaignFormSchema),
    defaultValues: {
      campaignName: "",
      organisationId: "",
      campaignSubject: "",
      followUpFrequency: "",
      numberOfRounds: 1,
      gapBetweenRounds: 1,
      startTime: "",
      endTime: "",
      emailsPerRound: 1,
      leadsFile: undefined,
      emailTemplates: [{ content: "" }],
    },
  });

  const { control } = form;
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "emailTemplates",
  });
  const [csvError, setCsvError] = useState<string | null>(null);
  const [csvHeaders, setCsvHeaders] = useState<string[]>([]);
  const [csvData, setCsvData] = useState<object[]>([]);

  async function onSubmit(data: z.infer<typeof CampaignFormSchema>) {
    console.log("on submit clicked", JSON.stringify(data, null, 2));
    console.log("Email Templates:", data.emailTemplates);

    const campaignData = {
      orgId: data.organisationId, // Renamed from organisationId
      name: data.campaignName,
      followUpFrequency: data.followUpFrequency, // This should be formatted as expected
      noOfRounds: data.numberOfRounds,
      dailyNoOfSchedules: data.emailsPerRound, // Assuming this means emails per round
      mailsPerSchedule: data.emailsPerRound, // Adjust based on your logic
      gapBetweenSchedule: data.gapBetweenRounds,
      startDate: data.startTime,
      endDate: data.endTime,
      companyName: data.campaignSubject,
    };

    console.log(campaignData);

    try {
      const createCampaignResponse = await createCampaign(campaignData);
      const campaignId = createCampaignResponse.data.campaign.id;

      const leadsData = {
        campaignId: campaignId,
        leadList: (csvData as Leads[])?.map((lead: Leads) => {
          const { email, name, ...meta } = lead; // Extract Email and Name, and rest as meta
          return {
            email: email, // Assuming "Email" is the key from your leads data
            name: name, // Assuming "Name" is the key from your leads data
            meta: {
              // Use the rest of the lead object as meta
              ...meta,
            },
          };
        }),
      };

      // 2. Prepare the email templates payload

      // Clean and prepare email templates content
      const contexts = data.emailTemplates.map((template) =>
        cleanEmailContent(template.content)
      );

      const emailTemplates = {
        campaignId: campaignId,
        contexts: contexts,
      };

      createLeadslist(leadsData);
      createEmailContexts(emailTemplates);

      console.log("Leads Data to be sent:", JSON.stringify(leadsData, null, 2));
    } catch (error) {
      console.error("Error creating campaign or leads:", error);
    } finally {
      router.push("/campaigns");
    }
  }

  const onFileChangeHandlecsv = (files: FileList | null) => {
    handleCsvUpload(files, emailRegex, setCsvError, setCsvHeaders, setCsvData);
  };

  useEffect(() => {
    loadAllOrg();
  }, [loadAllOrg]);

  useEffect(() => {
    // Update organisation options whenever organisationList changes
    const options = organisationList.map((org) => ({
      label: org.name,
      value: org.id,
    }));
    setOrganisationOptions(options);
  }, [organisationList]);

  return (
    <div className="w-full mt-10 gap-5 space-y-0 mb-10">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-6 w-full mx-auto"
        >
          <div className="grid grid-flow-col">
            <section className="col-span-2 mt-5">
              <h2 className="text-xl font-medium mb-4 space-y-2 pt-3">
                General
              </h2>
              {/* Campaign Name */}
              <FormField
                control={form.control}
                name="campaignName"
                render={({ field }) => (
                  <InputFormField
                    label="Campaign Name"
                    placeholder="Enter campaign name"
                    field={field}
                  />
                )}
              />

              {/* Organisation Name */}
              <FormField
                control={form.control}
                name="organisationId"
                render={({ field }) => (
                  <SelectFormField
                    label="Select Organisation"
                    options={organisationOptions}
                    field={field}
                  />
                )}
              />

              {/* Campaign Subject Lines */}
              <FormField
                control={form.control}
                name="campaignSubject"
                render={({ field }) => (
                  <TextAreaFormField
                    label="Campaign Subject Lines"
                    field={field}
                  />
                )}
              />

              {/* Follow-up Frequency */}
              <FormField
                control={form.control}
                name="followUpFrequency"
                render={({ field }) => (
                  <ToggleGroupFromField
                    label="Follow-up Frequency"
                    options={followUpOptions}
                    field={field}
                  />
                )}
              />

              {/* Number of Rounds */}
              <FormField
                control={form.control}
                name="numberOfRounds"
                render={({ field }) => (
                  <InputFormField
                    type="number"
                    label="Number of Rounds"
                    placeholder="Enter number of rounds"
                    field={field}
                  />
                )}
              />

              {/* Gap Between Rounds */}
              <FormField
                control={form.control}
                name="gapBetweenRounds"
                render={({ field }) => (
                  <InputFormField
                    type="number"
                    label="Gap Between Rounds (in minutes)"
                    placeholder="Enter gap in days"
                    field={field}
                  />
                )}
              />

              {/* Start Time */}
              <div className="flex space-x-6">
                <FormField
                  control={form.control}
                  name="startTime"
                  render={({ field }) => (
                    <InputFormField
                      label="Start Time"
                      placeholder="Enter start time"
                      field={field}
                    />
                  )}
                />

                {/* End Time */}
                <FormField
                  control={form.control}
                  name="endTime"
                  render={({ field }) => (
                    <InputFormField
                      label="End Time"
                      placeholder="Enter end time"
                      field={field}
                    />
                  )}
                />
              </div>

              {/* Emails per Round */}
              <FormField
                control={form.control}
                name="emailsPerRound"
                render={({ field }) => (
                  <InputFormField
                    type="number"
                    label="Emails per Round"
                    placeholder="Enter number of emails per round"
                    field={field}
                    onChange={(e) => field.onChange(parseFloat(e.target.value))}
                  />
                )}
              />
            </section>
            <div className="w-[1px] h-[100%] bg-gray-300 ml-8"></div>
            <section className="col-span-3  mt-5 pl-8">
              <div className="flex justify-between items-center mb-7 w-full">
                <h2 className="text-xl font-medium space-y-2 pt-3">
                  Mail Stage Content
                </h2>
                <FormField
                  control={form.control}
                  name="leadsFile"
                  render={({ field }) => (
                    <InputFormField
                      label="Upload Leads"
                      type="file"
                      placeholder="upload the leads csv"
                      accept=".csv"
                      hidden={true}
                      onChange={(e) => {
                        field.onChange(e.target.files);
                        onFileChangeHandlecsv(e.target.files);
                      }}
                    />
                  )}
                />
              </div>
              {csvError && <p className="text-red-500">{csvError}</p>}
              {!csvError && csvHeaders.length > 0 && (
                <div className="flex flex-wrap space-x-1 p-3 pl-0">
                  <Badge variant="secondary" className="pl-0">
                    Generated Values
                  </Badge>
                  {csvHeaders.map((name) => (
                    <Badge key={name}>{name}</Badge>
                  ))}
                </div>
              )}

              {fields.map((item, index) => (
                <div key={item.id} className="flex mb-4">
                  <div className="w-[95%]">
                    <h4 className="text-sm font-semibold mb-2">
                      {index === 0 ? "Initial Mail" : `Stage ${index}`}
                    </h4>
                    <FormField
                      control={control}
                      name={`emailTemplates.${index}.content`} // Updated name for nested fields
                      render={({ field }) => (
                        <RichTextEditorFormField field={field} />
                      )}
                    />
                  </div>

                  {/* Remove button logic */}
                  {fields.length > 1 && index !== 0 && (
                    <Button
                      type="button"
                      onClick={() => remove(index)}
                      className="rounded-full p-1 m-0 h-fit bg-red-500 mt-[1rem]"
                      disabled={index < fields.length - 1} // Disable if there are stages after the current one
                    >
                      <X className="w-2 h-2 p-0 m-0" color="#fff" />
                    </Button>
                  )}
                </div>
              ))}
              <div className="flex items-center">
                <hr className="flex-grow border-t border-gray-300" />
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => append({ content: "" })} // Append new email template
                >
                  <Plus className="w-4 h-4 mr-1" />
                  ADD
                </Button>
                <hr className="flex-grow border-t border-gray-300" />
              </div>
            </section>
          </div>
          <div className="space-y-0">
            <Button type="submit">Submit Campaign</Button>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default CreateCampaignForm;
