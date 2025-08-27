import Profile from "@/pages/Profile";
import Deposit from "@/pages/User/Deposit";
import Overview from "@/pages/User/Overview";
import SendMoney from "@/pages/User/SendMoney";
import TancHistory from "@/pages/User/TancHistory";
import Withdraw from "@/pages/User/Withdraw";
import { ISidebarItem } from "@/types";

export const userSidebarItems: ISidebarItem[] = [
  {
    title: "History",
    items: [
      {
        title: "Overview",
        url: "/user/overview",
        component: Overview,
        icon: "Wallet",
      },
      {
        title: "Deposit",
        url: "/user/deposit",
        component: Deposit,
        icon: "Deposit",
      },
      {
        title: "Withdraw",
        url: "/user/withdraw",
        component: Withdraw,
        icon: "Withdraw",
      },
      {
        title: "Send Money",
        url: "/user/send-money",
        component: SendMoney,
        icon: "SendMoney",
      },
      {
        title: "History",
        url: "/user/transaction",
        component: TancHistory,
        icon: "History",
      },
      {
        title: "Profile",
        url: "/user/me",
        component: Profile,
        icon: "Profile",
      },
    ],
  },
];
