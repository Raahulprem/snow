"use client";
import { Button } from "../atom/button";

const SubHeader = ({
  subHeaderTitle,
  buttonTitle,
  buttonClick,
  buttonVisible = true,
}: SubHeaderProps) => {
  return (
    <div className="flex justify-between w-full ">
      <h1 className="font-medium">{subHeaderTitle}</h1>
      {buttonVisible && (
        <Button onClick={() => buttonClick?.()}>{buttonTitle}</Button>
      )}
    </div>
  );
};

export default SubHeader;
