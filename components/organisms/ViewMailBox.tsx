import dashboardSample from "@/utils/DashboardSample.svg";
import Image from "next/image";

const ViewMailBox = () => {
  return (
    <div className="container mx-auto pb-0 pt-8">
      <Image src={dashboardSample} alt="dashboardSample" />
    </div>
  );
};

export default ViewMailBox;
