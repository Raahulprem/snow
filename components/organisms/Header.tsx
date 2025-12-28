"use client";
import companyLogo from "@/public/assets/images/OD/ODStudio.svg";
import Image from "next/image";
import ProfileSelect from "../atom/ProfileSelect";
import { Separator } from "../atom/separator";
import NavTray from "../molecules/NavTray";
import FeedbackDialog from "./feedbackDialog";
import SupportDialog from "./supportDialog";

const Header = () => {
  const navItems: NavItem[] = [
    { name: "Organisations", path: "/organisations" },
    { name: "Campaigns", path: "/campaigns" },
    { name: "Settings", path: "/settings" },
  ];

  return (
    <div className="px-6 h-fit border-b-2 border-spacing-0">
      <div className="pt-4 flex flex-col gap-2">
        <div className="flex justify-between">
          <div className="flex items-center gap-4">
            <span>
              <Image src={companyLogo} alt="company-logo" className="w-8" />
            </span>
            <span className="h-5">
              <Separator orientation="vertical" />
            </span>
            <span>
              <ProfileSelect />
            </span>
          </div>
          <div className="flex gap-1 items-center">
            <span>
              <FeedbackDialog/>
            </span>
            <span className="text-inactive hover:text-active">
              <SupportDialog/>
            </span>
          </div>
        </div>
        <div className="ml-[58px] ">
          <NavTray navItems={navItems} />
        </div>
      </div>
      <div></div>
    </div>
  );
};

export default Header;
