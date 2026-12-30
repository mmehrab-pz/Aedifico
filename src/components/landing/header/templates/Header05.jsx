export default function Header05() {
  return (
    <header className="bg-white text-[#171717]">
      <div className="bg-[#d9ff5a] px-4 py-2 text-center text-[11px] font-bold uppercase tracking-[0.15em]">
        Free shipping on orders over $100
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-5 py-6">
          <a href="#" className="text-3xl font-black uppercase leading-none tracking-[-0.08em]">
            Unform<span className="text-[#a3bd38]">.</span>
          </a>

          <nav
            aria-label="Main navigation"
            className="order-3 flex w-full flex-wrap items-center gap-x-7 gap-y-3 border-t border-neutral-200 pt-4 text-xs font-bold uppercase tracking-[0.12em] md:order-0 md:w-auto md:border-0 md:pt-0"
          >
            <a href="#" className="transition hover:text-[#7b9223]">New arrivals</a>
            <a href="#" className="transition hover:text-[#7b9223]">Clothing</a>
            <a href="#" className="transition hover:text-[#7b9223]">Accessories</a>
            <a href="#" className="transition hover:text-[#7b9223]">Our story</a>
          </nav>

          <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-wider">
            <a href="#" className="hidden transition hover:text-[#7b9223] sm:block">
              Account
            </a>
            <a
              href="#"
              className="border border-neutral-900 px-4 py-2.5 transition hover:bg-neutral-900 hover:text-white"
            >
              Cart <span aria-hidden="true" className="ml-1">↗</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
