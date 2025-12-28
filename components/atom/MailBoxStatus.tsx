import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./tooltip";

const MailBoxStatus = ({ mailBoxStatus }: { mailBoxStatus: string[] }) => {
  return (
    <div className="flex gap-1">
      {mailBoxStatus.map((value, index) => {
        return (
          <TooltipProvider key={index}>
            <Tooltip>
              <TooltipTrigger>
                <div
                  className={cn("w-2 h-9 rounded-2xl", {
                    "bg-green-500": value === "oauth completed",
                    "bg-red-500": value === "inactive",
                    "bg-yellow-400": value === "logged In",
                  })}
                ></div>
              </TooltipTrigger>
              <TooltipContent>
                <p>{value}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        );
      })}
    </div>
  );
};

export default MailBoxStatus;
