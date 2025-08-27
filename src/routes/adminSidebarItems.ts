// import AddDivision from "@/pages/Admin/AddDivision";
// import AddTour from "@/pages/Admin/AddTour";
// import AddTourType from "@/pages/Admin/AddTourType";
// import Analytics from "@/pages/Admin/Analytics";
import Profile from "@/pages/Profile";
import { ISidebarItem } from "@/types";
import { lazy } from "react";

const Analytics = lazy(() => import("@/pages/Admin/Analytics"));

export const adminSidebarItems: ISidebarItem[] = [
  {
    title: "Dashboard",
    items: [
      {
        title: "Analytics",
        url: "/admin/analytics",
        component: Analytics,
      },
    ],
  },
  {
    title: "Tour Management",
    items: [
      {
        title: "Add Tour Type",
        url: "/admin/add-tour-type",
        component: Analytics,
      },
      {
        title: "Add Division",
        url: "/admin/add-division",
        component: Analytics,
      },
      {
        title: "Add Tour",
        url: "/admin/add-tour",
        component: Analytics,
      },
      {
        title: "Profile",
        url: "/admin/me",
        component: Profile,
        icon: "Profile",
      },
    ],
  },
];
