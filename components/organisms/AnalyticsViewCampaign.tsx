import Image from "next/image";
import React from "react";
import dashboardSample from "@/utils/DashboardSample.svg";

const AnalyticsViewCampaign = () => {
  return (
    <div className="p-6 bg-white">
      <Image
        src={dashboardSample}
        alt="analytics"
        width={1480}
        height={400}
      ></Image>
    </div>
  );
};

export default AnalyticsViewCampaign;
