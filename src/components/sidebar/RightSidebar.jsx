import { Sidebar, SidebarContent } from "@/components/dashboard-ui/sidebar";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/dashboard-ui/sheet";

export default function RightSidebar({ open, onToggle, mobileOpen, onMobileOpenChange }) {
  return (
    <>
      <div
        className={`relative hidden h-svh shrink-0 transition-[width] duration-200 ease-linear md:block ${open ? "w-(--sidebar-width)" : "w-0"}`}
      >
        <button
          type="button"
          data-sidebar="rail"
          data-slot="sidebar-rail"
          aria-label="Toggle right sidebar"
          aria-controls="right-sidebar"
          aria-expanded={open}
          title="Toggle right sidebar"
          onClick={onToggle}
          className={`absolute inset-y-0 left-0 z-20 w-4 -translate-x-1/2 after:absolute after:inset-y-0 after:left-1/2 after:w-0.5 hover:after:bg-sidebar-border ${open ? "cursor-e-resize" : "cursor-w-resize"}`}
        />
        <div
          id="right-sidebar"
          aria-hidden={!open}
          className="h-full w-full overflow-hidden"
        >
          <Sidebar
            side="right"
            collapsible="none"
            role="complementary"
            aria-label="Details sidebar"
            className="h-svh border-l border-sidebar-border"
          >
            <SidebarContent />
          </Sidebar>
        </div>
      </div>
      <Sheet open={mobileOpen} onOpenChange={onMobileOpenChange}>
        <SheetContent id="right-sidebar-mobile" side="right" className="bg-sidebar text-sidebar-foreground">
          <SheetHeader className="sr-only">
            <SheetTitle>Details sidebar</SheetTitle>
            <SheetDescription>Displays details for the selected item.</SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </>
  );
}
