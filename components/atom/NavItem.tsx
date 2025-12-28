import { cn } from "@/lib/utils";
import Link from "next/link";

const NavItem = ({ itemname, active, path }: NavItemProps) => {
  return (
    <Link
      href={`${path}`}
      className={cn(
        "px-3 py-4 font-medium cursor-pointer hover:text-accent-foreground",
        active ? "border-active border-b-2 text-active" : "text-inactive"
      )}
    >
      {itemname}
    </Link>
  );
};

export default NavItem;
