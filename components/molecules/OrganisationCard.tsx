"use client";
import { EllipsisVertical } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../atom/avatar";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../atom/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../atom/dropdown-menu";
import { Badge } from "../atom/badge";
import { Progress } from "../atom/progress";
import { organisationCardProps } from "@/types/organisationsPage";
import { useRouter } from "next/navigation";
import { EmailServiceProvider } from "@/lib/enums";

const OrganisationCard = ({
  id,
  name,
  description,
  status,
  mailBoxType,
  logo,
}: organisationCardProps) => {
  const router = useRouter();

  const handleView = () => {
    router.push(`/organisations/${id}`);
  };

  const handleEdit = () => {};

  const handleDelete = () => {};

  return (
    <Card className="w-[344px] h-fit rounded-lg relative">
      <div className="h-[50%] mt-[8%] w-[1px] bg-primary absolute" />
      <CardHeader className="flex flex-col gap-2 pb-4 rounded-t-2xl">
        <div className="flex justify-between ">
          <Avatar>
            <AvatarImage src={logo} className="rounded-lg" />
            <AvatarFallback>{name[0]}</AvatarFallback>
          </Avatar>
          <DropdownMenu>
            <DropdownMenuTrigger>
              <EllipsisVertical />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem className="cursor-pointer" onClick={handleView}>
                View
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="cursor-pointer" onClick={handleEdit}>
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem
                className="cursor-pointer focus:bg-destructive focus:text-secondary"
                onClick={handleDelete}
              >
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div className="flex flex-col gap-1 h-[68px]">
          <CardTitle>{name}</CardTitle>
          <CardDescription className=" line-clamp-2">
            {description}
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className="border-b-2 border-spacing-0 pb-4">
        <div className="flex items-center gap-4">
          <Avatar className="size-7 rounded-lg">
            <AvatarImage
              src={
                EmailServiceProvider[
                  mailBoxType as keyof typeof EmailServiceProvider
                ]
              }
            />
            <AvatarFallback>G</AvatarFallback>
          </Avatar>

          <Badge variant="outline" className="flex gap-2 h-6 items-center">
            {status ? "Active" : "Inactive"}
          </Badge>
        </div>
      </CardContent>
      <CardFooter className="flex flex-col p-4 gap-2">
        <div className="flex justify-between w-full">
          <h6>Mail OAuth Status</h6>
          {/* <h6>{`${rad}/${oAuthMailsTotal}`}</h6> */}
        </div>

        <Progress value={Math.random() * 100} progressColor="bg-primary" />
      </CardFooter>
    </Card>
  );
};

export default OrganisationCard;
