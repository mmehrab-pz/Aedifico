"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/layout/header/Header";
import AppSidebar from "@/components/sidebar/AppSidebar";
import RightSidebar from "@/components/sidebar/RightSidebar";
import DashboardThemeProvider from "@/providers/DashboardThemeProvider";
import { TooltipProvider } from "@/components/dashboard-ui/tooltip";
import { useIsMobile } from "@/hooks/use-mobile";

import {
  SidebarInset,
  SidebarProvider,
} from "@/components/dashboard-ui/sidebar";

export default function DashboardLayout({ children }) {
  const isMobile = useIsMobile();
  const [rightOpen, setRightOpen] = useState(true);
  const [rightMobileOpen, setRightMobileOpen] = useState(false);
  const rightSidebarOpen = isMobile ? rightMobileOpen : rightOpen;

  useEffect(() => {
    if (!isMobile) setRightMobileOpen(false);
  }, [isMobile]);

  function toggleRightSidebar() {
    if (isMobile) {
      setRightMobileOpen((open) => !open);
    } else {
      setRightOpen((open) => !open);
    }
  }

  return (
    <DashboardThemeProvider>
      <TooltipProvider>
        <SidebarProvider>
          <AppSidebar />
          <SidebarInset className="flex h-dvh min-w-0 flex-col overflow-hidden">
            <Header
              rightSidebarOpen={rightSidebarOpen}
              rightSidebarId={isMobile ? "right-sidebar-mobile" : "right-sidebar"}
              onToggleRightSidebar={toggleRightSidebar}
            />
            <main className="dashboard-scroll flex-1 overflow-y-auto bg-white">{children}</main>
          </SidebarInset>
          <RightSidebar
            open={rightOpen}
            onToggle={toggleRightSidebar}
            mobileOpen={rightMobileOpen}
            onMobileOpenChange={setRightMobileOpen}
          />
        </SidebarProvider>
      </TooltipProvider>
    </DashboardThemeProvider>
  );
}

