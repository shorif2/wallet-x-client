import { AppSidebar } from "@/components/app-sidebar";
import { Separator } from "@/components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { useUserInfoQuery } from "@/redux/features/auth.api";

import { Outlet } from "react-router";

export default function DashboardLayout() {
  const { data } = useUserInfoQuery(undefined);
  const { name, wallet } = data?.data || {};
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 justify-between items-center gap-2 border-b px-4">
          <div className="flex items-center gap-2">
            <SidebarTrigger className="-ml-1" />
            <Separator
              orientation="vertical"
              className="mr-2 data-[orientation=vertical]:h-4 "
            />
            <p className="text-xl font-semibold">Overview</p>
          </div>
          <div className="flex justify-center items-center space-x-2 ">
            <div className=" items-center gap-2">
              <h2 className="text-sm">Balance</h2>
              <p className="text-xs font-medium">$ {wallet?.balance}.00</p>
            </div>
            <div className="bg-gray-300 flex items-center justify-center rounded p-2 w-8 h-8">
              <p>{name ? name[0] : "0"}</p>
            </div>
          </div>
        </header>
        <div className="h-[calc(100vh-4rem)] overflow-auto p-6 ">
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
