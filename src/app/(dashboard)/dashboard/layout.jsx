"use client";

import { Header } from "@/components/layout/header/Header";
import AppSidebar from "@/components/sidebar/AppSidebar";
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
          <SidebarInset className="flex h-dvh flex-col overflow-hidden">
            <Header />
            <main className="dashboard-scroll flex-1 overflow-y-auto bg-[color-mix(in_oklab,var(--muted)_40%,transparent)] p-4">{children}</main>
          </SidebarInset>
        </SidebarProvider>
      </TooltipProvider>
    </DashboardThemeProvider>
  );
}

