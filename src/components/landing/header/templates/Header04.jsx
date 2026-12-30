export default function Header04() {
  return (
    <header className="bg-[#eeefff] px-4 py-4 text-[#201b3d] sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-4 rounded-2xl border border-white bg-white/80 px-5 py-4 shadow-[0_10px_40px_rgba(70,55,150,0.08)] sm:px-6 lg:flex-nowrap">
        <a href="#" className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#7357e8] text-lg font-bold text-white"
          >
            ✳
          </span>
          <span className="text-xl font-bold tracking-tight">orbit</span>
        </a>

        <nav
          aria-label="Main navigation"
          className="order-3 flex w-full flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#ebe9f5] pt-4 text-sm font-medium text-[#69647e] lg:order-0 lg:w-auto lg:border-0 lg:pt-0"
        >
          <a href="#" className="transition hover:text-[#7357e8]">Product</a>
          <a href="#" className="transition hover:text-[#7357e8]">Solutions</a>
          <a href="#" className="transition hover:text-[#7357e8]">Pricing</a>
          <a href="#" className="transition hover:text-[#7357e8]">Resources</a>
        </nav>

        <div className="flex items-center gap-4 text-sm font-semibold">
          <a href="#" className="hidden transition hover:text-[#7357e8] sm:block">
            Log in
          </a>
          <a
            href="#"
            className="rounded-xl bg-[#7357e8] px-5 py-3 text-white transition hover:bg-[#6043d2]"
          >
            Get started <span aria-hidden="true" className="ml-1">↗</span>
          </a>
        </div>
      </div>
    </header>
  );
}
