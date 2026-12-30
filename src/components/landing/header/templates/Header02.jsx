import React from "react";

export default function Header02() {
  return (
    <header className="bg-[#151515] text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-5 py-5">
          {/* Logo */}
          <a href="/" aria-label="Studio North home" className="group">
            <span className="block text-xl font-black uppercase leading-none tracking-[-0.06em]">
              Studio
              <span className="ml-1 text-[#c7f36b]">North</span>
              <span className="text-[#c7f36b]">®</span>
            </span>
            <span className="mt-1 block text-[10px] font-medium uppercase tracking-[0.2em] text-white/40">
              Independent creative studio
            </span>
          </a>

          {/* Navigation */}
          <nav
            aria-label="Main navigation"
            className="order-3 flex w-full flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/10 pt-4 text-sm text-white/60 md:order-0 md:w-auto md:border-0 md:pt-0"
          >
            <a href="#" className="transition hover:text-white">
              Work
            </a>
            <a href="#" className="transition hover:text-white">
              Studio
            </a>
            <a href="#" className="transition hover:text-white">
              Services
            </a>
            <a href="#" className="transition hover:text-white">
              Journal
            </a>
          </nav>

          {/* Contact */}
          <a
            href="#"
            className="group inline-flex items-center gap-4 rounded-full border border-white/20 py-2 pl-4 pr-2 text-sm font-medium transition hover:border-[#c7f36b]"
          >
            Let&apos;s talk
            <span
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#c7f36b] text-base text-[#151515] transition group-hover:rotate-45"
            >
              ↑
            </span>
          </a>
        </div>

        {/* Bottom detail */}
        <div className="flex items-center justify-between border-t border-white/10 py-2.5 text-[10px] font-medium uppercase tracking-[0.16em] text-white/40">
          <span>Ideas made to move</span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#c7f36b]" />
            Available worldwide
          </span>
        </div>
      </div>
    </header>
  );
}
