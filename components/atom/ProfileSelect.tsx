import { Button } from "./button";

const ProfileSelect = ({ name = "OD Studio" }) => {
  return (
    <Button variant="outline" className="flex gap-2 p-[6px]">
      <span className=" px-2 py-1 bg-primary rounded-lg">{name[0]}</span>
      <span>{name}&apos;s WorkSpace</span>
    </Button>
  );
};

export default ProfileSelect;
