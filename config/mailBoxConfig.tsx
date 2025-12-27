import { Avatar, AvatarFallback, AvatarImage } from "@/components/atom/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/atom/dropdown-menu";
import { EmailServiceProvider } from "@/lib/enums";
import { mailBoxColumn } from "@/types/organisationsPage";
import { ColumnDef } from "@tanstack/react-table";
import { Ellipsis } from "lucide-react";
import Image from "next/image";

const MailboxNameCell: React.FC<{ row: { original: mailBoxColumn } }> = ({
  row,
}) => {
  const { esp, name } = row.original;

  return (
    <div className="flex items-center gap-2">
      <Image
        width={20}
        height={20}
        src={EmailServiceProvider[esp as keyof typeof EmailServiceProvider]}
        alt={name}
      />

      <span className="font-medium text-active">{name}</span>
    </div>
  );
};

const EmailAndPasswordCell: React.FC<{ row: { original: mailBoxColumn } }> = ({
  row,
}) => {
  const { email, password } = row.original;
  return (
    <div className="flex flex-col gap-2">
      <span className="font-medium text-active">{email}</span>
      <span className="text-xs text-inactive">{password}</span>
    </div>
  );
};

const IpConfigAdsCell: React.FC<{ row: { original: mailBoxColumn } }> = ({
  row,
}) => {
  const { ipAddress, adsPowerId } = row.original;
  return (
    <div className="flex flex-col gap-2">
      <span className="font-medium text-active">{ipAddress}</span>
      <span className="text-xs text-inactive">{adsPowerId}</span>
    </div>
  );
};

const CreatedByCell: React.FC<{ row: { original: mailBoxColumn } }> = ({
  row,
}) => {
  const { createdBy } = row.original;
  return (
    <div className="flex gap-2 items-center">
      <Avatar className="size-5">
        <AvatarImage
          src="/assets/images/OD/ODStudio.svg"
          className="rounded-lg"
        />
        <AvatarFallback>OD</AvatarFallback>
      </Avatar>
      <span className="font-medium text-active">{createdBy}</span>
    </div>
  );
};

const ActionCell: React.FC<{
  row: { original: mailBoxColumn };
  viewMailBox: (id: number) => void; // Accept the callback as a prop
}> = ({ row, viewMailBox }) => {
  const { id } = row.original;

  return (
    <div className="w-9">
      <DropdownMenu>
        <DropdownMenuTrigger>
          <Ellipsis />
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem
            className="cursor-pointer"
            onClick={() => viewMailBox(id)} // Trigger the callback with the ID
          >
            View
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem className="cursor-pointer">Edit</DropdownMenuItem>
          <DropdownMenuItem className="cursor-pointer focus:bg-destructive focus:text-secondary">
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export const mailboxColumnsConfig = (
  viewMailBox: (id: number) => void // Accept the callback as an argument
): ColumnDef<mailBoxColumn>[] => [
  {
    header: "Mailbox Name",
    cell: MailboxNameCell,
  },
  {
    header: "Email and Password",
    cell: EmailAndPasswordCell,
  },
  {
    header: "IP Proxy and Ads ID ",
    cell: IpConfigAdsCell,
  },
  {
    header: "Created By",
    cell: CreatedByCell,
  },
  {
    header: "Actions",
    cell: ({ row }) => <ActionCell row={row} viewMailBox={viewMailBox} />, // Pass the callback
  },
];
