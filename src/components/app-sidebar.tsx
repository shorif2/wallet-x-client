import * as React from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import Logo from "@/assets/icons/Logo";
import { Link } from "react-router";
import { useUserInfoQuery } from "@/redux/features/auth.api";
import { getSidebarItems } from "@/utils/getSidebarItems";
import {
  BanknoteArrowDown,
  BanknoteArrowUp,
  History,
  Send,
  UserRound,
  Wallet,
} from "lucide-react";

const icons = {
  Wallet: <Wallet />,
  Deposit: <BanknoteArrowUp />,
  Withdraw: <BanknoteArrowDown />,
  SendMoney: <Send />,
  History: <History />,
  Profile: <UserRound />,
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { data: userData } = useUserInfoQuery(undefined);

  const data = {
    navMain: getSidebarItems(userData?.data?.role),
  };

  return (
    <Sidebar {...props}>
      <SidebarHeader className="items-center ">
        <Link to="/" className="flex items-center justify-start gap-2">
          <Logo /> <span>WalletX</span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        {/* We create a SidebarGroup for each parent. */}
        {data.navMain.map((item) => (
          <SidebarGroup key={item.title}>
            <SidebarGroupLabel>{item.title}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {item.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                      <Link
                        to={item.url}
                        className="flex items-center gap-4  p-4 hover:bg-accent hover:text-accent-foreground"
                      >
                        {icons[item.icon as keyof typeof icons]}
                        {item.title}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
