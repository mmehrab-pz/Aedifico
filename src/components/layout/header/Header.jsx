
import { Separator } from "@/components/dashboard-ui/separator";
import { SidebarTrigger } from "@/components/dashboard-ui/sidebar";
import { HeaderAvatar } from "./HeaderAvatar";
import ChangeMode from "./ChangeMode";
import ChangeTheme from "./ChangeTheme";
import { Notif } from "./Notif";
import { SearchBox } from "./SearchBox";


export function Header() {
  return (
    <header className="flex h-13.75 w-full items-center justify-between gap-2 border-b border-b-border bg-[color-mix(in_oklab,var(--background)_40%,transparent)] px-3 sm:pr-3.75 sm:pl-6.25">
      <section className={'flex min-w-0 items-center gap-2 sm:gap-5'}>
        <SidebarTrigger className="-ml-1" />
        <SearchBox />
      </section>
      <section className={"flex items-center gap-2"}>
        <Notif />
        <ChangeTheme />
        <ChangeMode />
        <HeaderAvatar />
      </section>
    </header>
  );
}

