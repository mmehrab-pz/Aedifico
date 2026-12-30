"use client";

import { Header } from "@/components/layout/header/Header";
import AppSidebar from "@/components/sidebar/AppSidebar";
import RightSidebar from "@/components/sidebar/RightSidebar";
import DashboardThemeProvider from "@/providers/DashboardThemeProvider";
import { TooltipProvider } from "@/components/dashboard-ui/tooltip";

import {
  SidebarInset,
  SidebarProvider,
} from "@/components/dashboard-ui/sidebar";

export default function DashboardLayout({ children }) {
  return (
    <DashboardThemeProvider>
      <TooltipProvider>
        <SidebarProvider>
          <AppSidebar />
          <SidebarInset className="flex h-dvh min-w-0 flex-col overflow-hidden">
            <Header />
            <main className="dashboard-scroll flex-1 overflow-y-auto bg-[color-mix(in_oklab,var(--muted)_40%,transparent)] p-4">{children}</main>
          </SidebarInset>
          <RightSidebar />
        </SidebarProvider>
      </TooltipProvider>
    </DashboardThemeProvider>
  );
}

