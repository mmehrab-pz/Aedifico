import { Sidebar, SidebarContent } from "@/components/dashboard-ui/sidebar";

export default function RightSidebar() {
  return (
    <Sidebar
      side="right"
      collapsible="none"
      role="complementary"
      aria-label="Details sidebar"
      className="hidden h-svh shrink-0 border-l border-sidebar-border md:flex"
    >
      <SidebarContent />
    </Sidebar>
  );
}
