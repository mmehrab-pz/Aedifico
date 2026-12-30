export default function Header01() {
  return (
    <header className="bg-[#f8f7f3] text-[#1c1c1a]">
      {/* Announcement bar */}
      <div className="bg-[#20211f] px-4 py-2.5 text-center text-xs font-medium tracking-wide text-white">
        Thoughtful design for everyday living.
        <a
          href="/about"
          className="ml-2 underline decoration-white/50 underline-offset-4 transition hover:decoration-white"
        >
          Discover our story
        </a>
        <span aria-hidden="true" className="ml-1">
          ↗
        </span>
      </div>

      {/* Main navigation */}
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-5 px-5 py-5 sm:px-8 lg:flex-nowrap lg:px-12">
        <a
          href="#"
          aria-label="Forma home"
          className="flex items-center gap-2.5"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#d5e3b3] text-lg font-bold"
          >
            f.
          </span>
          <span className="text-xl font-semibold tracking-tight">
            forma<span className="text-[#8d9c75]">.</span>
          </span>
        </a>

        <nav
          aria-label="Main navigation"
          className="order-3 flex w-full flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#e5e5dd] pt-4 text-sm font-medium text-[#62645d] lg:order-0 lg:w-auto lg:gap-8 lg:border-0 lg:pt-0"
        >
          <a href="#" className="text-[#1c1c1a] transition hover:text-[#718052]">
            Home
          </a>
          <a href="#" className="transition hover:text-[#718052]">
            Collections
          </a>
          <a href="#" className="transition hover:text-[#718052]">
            Our Story
          </a>
          <a href="#" className="transition hover:text-[#718052]">
            Journal
          </a>
        </nav>

        <a
          href="#"
          className="group inline-flex items-center gap-4 rounded-full bg-[#20211f] py-3 pl-5 pr-3 text-sm font-medium text-white transition hover:bg-[#3c4334]"
        >
          Explore the shop
          <span
            aria-hidden="true"
            className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition group-hover:translate-x-0.5"
          >
            ↗
          </span>
        </a>
      </div>
    </header>
  )
}
