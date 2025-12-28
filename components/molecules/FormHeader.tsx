"use client";
import { ChevronLeft } from "lucide-react";
import { Button } from "../atom/button";
import SubHeader from "./SubHeader";

const FormHeader = ({
  handleBack,
  subheaderprops,
}: {
  handleBack: () => void;
  subheaderprops: SubHeaderProps;
}) => {
  return (
    <div className="flex container gap-8">
      <Button
        className="rounded-full px-2 py-4"
        variant="outline"
        onClick={() => handleBack()}
      >
        <ChevronLeft />
      </Button>
      <SubHeader {...subheaderprops} />
    </div>
  );
};

export default FormHeader;
