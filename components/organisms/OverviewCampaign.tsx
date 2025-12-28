import { CampaignDetails } from "@/types/campaign";
import { Button } from "../atom/button";
import { Separator } from "../atom/separator";
import DetailsCell from "../molecules/DetailsCell";

const OverviewCampaign = ({
  orgName,
  companyName,
  followUpFrequency,
  noOfRounds,
  gapBetweenSchedule,
  startDate,
  endDate,
  mailsPerSchedule,
}: CampaignDetails) => {
  return (
    <div className="container mx-auto max-w-container grid grid-flow-col gap-5 mb-20">
      <main className="col-span-3">
        <div className="flex flex-col gap-3">
          <h3 className="font-semibold">Description</h3>
          <div className="border p-4 rounded-2xl bg-white shadow-md">
            {companyName}
          </div>
          <div className="flex flex-col gap-4 border border-destructive p-4 rounded-2xl bg-white shadow-md">
            <span>
              <h3 className="font-semibold">Delete Campaign</h3>
            </span>
            <div>
              Removing your campaign from your account will delete all
              configuartions associated with the campaign.
            </div>
            <div className="border-t-2 pt-4 flex justify-end">
              <Button variant="destructive">Remove Campaign</Button>
            </div>
          </div>
        </div>
      </main>
      <section className="col-span-2 flex">
        <Separator orientation="vertical" className="mr-6" />
        <div className="flex flex-col gap-4 rounded-xl pr-20">
          <h3 className="font-semibold mb-4">Details</h3>
          <div className="grid gap-4 col-auto">
            <DetailsCell>
              <span className="font-semibold">Organisation Name</span>
              <span className=" font-bold">{orgName}</span>
            </DetailsCell>
            <DetailsCell>
              <span className="font-semibold">Follow Up</span>
              <span>{followUpFrequency}</span>
            </DetailsCell>
            <div className="flex gap-4 items-center justify-start">
              <DetailsCell>
                <span className="font-semibold">No Of Rounds</span>
                <span>{noOfRounds}</span>
              </DetailsCell>
              <DetailsCell>
                <span className="font-semibold">Emails Per Round</span>
                <span>{mailsPerSchedule}</span>
              </DetailsCell>
            </div>
            <DetailsCell>
              <span className="font-semibold">Gap Between Rounds</span>
              <span>{gapBetweenSchedule + " minutes"}</span>
            </DetailsCell>

            <div className="flex gap-4 items-center justify-start">
              <DetailsCell>
                <span className="font-semibold">Start Time</span>
                <span>{startDate}</span>
              </DetailsCell>
              <DetailsCell>
                <span className="font-semibold">End Time</span>
                <span>{endDate}</span>
              </DetailsCell>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OverviewCampaign;
