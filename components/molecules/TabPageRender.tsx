"use client";
import { Tabs, TabsList, TabsTrigger } from "@/components/atom/tabs";
import { Suspense, useState } from "react";

const TabPageRender = ({
  tabContents,
}: {
  tabContents: { [key: string]: React.ReactNode };
}) => {
  const [selectedTab, setSelectedTab] = useState<number>(0);
  return (
    <Tabs defaultValue={Object.keys(tabContents)[0]}>
      <div className="w-full pb-0 pt-8 ">
        <TabsList className="container mx-auto ">
          {Object.entries(tabContents).map(([tabName], index) => {
            return (
              <TabsTrigger
                value={tabName}
                key={index}
                onClick={() => {
                  setSelectedTab(index);
                }}
                className="border-0"
              >
                {tabName}
              </TabsTrigger>
            );
          })}
        </TabsList>
      </div>
      <Suspense fallback={<div>Loading...</div>}>
        <div className="pt-8 flex justify-center mt-0 bg-neutral-50 w-full">
          <div className="container mx-auto">
            {tabContents[Object.keys(tabContents)[selectedTab]]}
          </div>
        </div>
      </Suspense>
    </Tabs>
  );
};

export default TabPageRender;
