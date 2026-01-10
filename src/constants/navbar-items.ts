import Calculator from "../components/ui/icons/Calculator";
import CalendarIcon from "../components/ui/icons/CalendarIcon";
import Search from "../components/ui/icons/Search";
import Shop from "../components/ui/icons/Shop";
import Wallet from "../components/ui/icons/Wallet";

export const NAV_BAR_ITEMS = [
  {
    id: "calculator",
    label: "Budgeting",
    comp: Calculator,
  },
  {
    id: "calendar",
    label: "Calendar",
    comp: CalendarIcon,
  },
  {
    id: "search",
    label: "Search Activity",
    comp: Search,
  },
  {
    id: "wallet",
    label: "Payout Center",
    comp: Wallet,
  },
  {
    id: "shop",
    label: "Marketplace",
    comp: Shop,
  },
];
