import NavItem from "../atom/NavItem";
import { usePathname } from "next/navigation";

const NavTray = ({ navItems }: NavTrayProps) => {
  const pathname = usePathname();
  return (
    <div className="flex">
      {navItems.map((item, index) => {
        return (
          <NavItem
            key={index}
            path={item.path}
            itemname={item.name}
            active={pathname.includes(item.path)}
          />
        );
      })}
    </div>
  );
};

export default NavTray;
