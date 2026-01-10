import Article from "../components/ui/icons/Article";
import House from "../components/ui/icons/House";
import Scroll from "../components/ui/icons/Scroll";
import Task from "../components/ui/icons/Task";
import ToolBox from "../components/ui/icons/ToolBox";
import UserIcon from "../components/ui/icons/UserIcon";

export const ROUTE_PATHS = [
  {
    id: "dashboard",
    label: "Dashboard",
    comp: House,
    href: "/",
  },
  {
    id: "Listings",
    label: "Listings",
    comp: ToolBox,
    href: "#",
  },
  {
    id: "Users",
    label: "Users",
    comp: UserIcon,
    href: "#",
  },
  {
    id: "Requests",
    label: "Requests",
    comp: Article,
    href: "#",
  },
  {
    id: "Applications",
    label: "Applications",
    comp: Scroll,
    href: "#",
  },
  {
    id: "Tasks",
    label: "Tasks",
    comp: Task,
    href: "#",
  },
];
