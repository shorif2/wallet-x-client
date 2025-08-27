import { createBrowserRouter, Navigate } from "react-router";
import App from "../App";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import Homepage from "@/pages/Homepage";
import About from "@/pages/About";
import { withAuth } from "@/utils/withAuth";
import { TRole } from "@/types";
import { generateRoutes } from "@/utils/generateRoutes";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { role } from "@/constants/role";
import { adminSidebarItems } from "./adminSidebarItems";
import { userSidebarItems } from "./userSidebarItems";
import Contact from "@/components/modules/Homepage/Contact";
import Faq from "@/pages/Faq";
import Features from "@/pages/Features";
import { agentSidebarItems } from "./agentSidebarItems";
// import { withAuth } from "@/utils/withAuth";

export const router = createBrowserRouter([
  {
    Component: App,
    path: "/",
    children: [
      {
        Component: Homepage,
        index: true,
      },
      {
        Component: About,
        path: "about",
      },
      {
        Component: Contact,
        path: "contact",
      },
      {
        Component: Faq,
        path: "faq",
      },
      {
        Component: Features,
        path: "features",
      },
    ],
  },
  {
    Component: Login,
    path: "/login",
  },
  {
    Component: Register,
    path: "/register",
  },

  {
    Component: withAuth(DashboardLayout, role.admin as TRole),
    path: "/admin",
    children: [
      { index: true, element: <Navigate to="/admin/analytics" /> },
      ...generateRoutes(adminSidebarItems),
    ],
  },
  {
    Component: withAuth(DashboardLayout, role.user as TRole),
    path: "/user",
    children: [
      { index: true, element: <Navigate to="/user/overview" /> },
      ...generateRoutes(userSidebarItems),
    ],
  },
  {
    Component: withAuth(DashboardLayout, role.user as TRole),
    path: "/agent",
    children: [
      { index: true, element: <Navigate to="/agent/overview" /> },
      ...generateRoutes(agentSidebarItems),
    ],
  },
]);
