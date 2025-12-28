import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./avatar";

const AvatarWithLabel = ({ url, label }: { url: string; label: string }) => {
  return (
    <>
      <Avatar className="size-8">
        <AvatarImage src={url} />
        <AvatarFallback>{label[0]}</AvatarFallback>
      </Avatar>

      <span className="text-sm text-active font-medium">{label}</span>
    </>
  );
};

export default AvatarWithLabel;
