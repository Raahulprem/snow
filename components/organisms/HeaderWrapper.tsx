"use client";
import { SHOW_HEADER } from "@/lib/constants";
import { usePathname } from "next/navigation";
import Header from "./Header";

const HeaderWrapper = () => {
  const pathName = usePathname();
  return (
    <header>
      {SHOW_HEADER.some((headerPath) => pathName.startsWith(headerPath)) && (
        <Header />
      )}
    </header>
  );
};

export default HeaderWrapper;
