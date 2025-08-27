import Profile from "@/pages/Profile";
import Deposit from "@/pages/User/Deposit";
import Overview from "@/pages/User/Overview";
import TancHistory from "@/pages/User/TancHistory";
import Withdraw from "@/pages/User/Withdraw";
import { ISidebarItem } from "@/types";

export const agentSidebarItems: ISidebarItem[] = [
  {
    title: "History",
    items: [
      {
        title: "Overview",
        url: "/agent/overview",
        component: Overview,
        icon: "Wallet",
      },
      {
        title: "Deposit",
        url: "/agent/cash-out",
        component: Deposit,
        icon: "Deposit",
      },
      {
        title: "Withdraw",
        url: "/agent/cash-in",
        component: Withdraw,
        icon: "Withdraw",
      },
      {
        title: "History",
        url: "/agent/transaction",
        component: TancHistory,
        icon: "History",
      },
      {
        title: "Profile",
        url: "/agent/me",
        component: Profile,
        icon: "Profile",
      },
    ],
  },
];
