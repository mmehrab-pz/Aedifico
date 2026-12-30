
import { PanelRight } from "lucide-react";
import { Button } from "@/components/dashboard-ui/button";
import { SidebarTrigger } from "@/components/dashboard-ui/sidebar";
import { HeaderAvatar } from "./HeaderAvatar";
import ChangeMode from "./ChangeMode";
import ChangeTheme from "./ChangeTheme";
import { Notif } from "./Notif";
import { SearchBox } from "./SearchBox";


export function Header({ rightSidebarOpen, rightSidebarId, onToggleRightSidebar }) {
  return (
    <header className="flex h-13.75 w-full items-center justify-between gap-2 border-b border-b-border bg-[color-mix(in_oklab,var(--background)_40%,transparent)] px-3 sm:pr-3.75 sm:pl-6.25">
      <section className={'flex min-w-0 items-center gap-2 sm:gap-5'}>
        <SidebarTrigger className="-ml-1" aria-label="Toggle left sidebar" title="Toggle left sidebar" />
        <SearchBox />
      </section>
      <section className={"flex items-center gap-2"}>
        <Notif />
        <ChangeTheme />
        <ChangeMode />
        <HeaderAvatar />
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Toggle right sidebar"
          title="Toggle right sidebar"
          aria-expanded={rightSidebarOpen}
          aria-controls={rightSidebarId}
          onClick={onToggleRightSidebar}
        >
          <PanelRight />
        </Button>
      </section>
    </header>
  );
}

