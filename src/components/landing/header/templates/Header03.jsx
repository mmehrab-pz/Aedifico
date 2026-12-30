export default function Header03() {
  return (
    <header className="bg-[#f9f7f2] text-[#292822]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#d8d4c9] py-5">
          <p className="hidden text-xs uppercase tracking-[0.2em] text-[#777267] sm:block">
            Stories for curious minds
          </p>

          <a href="#" className="font-serif text-3xl font-bold tracking-tight sm:text-4xl">
            The Sunday Edit<span className="text-[#ba5d42]">.</span>
          </a>

          <a
            href="#"
            className="border border-[#292822] px-4 py-2 text-xs font-semibold uppercase tracking-wider transition hover:bg-[#292822] hover:text-white"
          >
            Subscribe
          </a>
        </div>

        <nav
          aria-label="Main navigation"
          className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3 py-4 text-xs font-semibold uppercase tracking-[0.13em] text-[#625f56] sm:gap-x-10"
        >
          <a href="#" className="text-[#ba5d42]">Home</a>
          <a href="#" className="transition hover:text-[#ba5d42]">Culture</a>
          <a href="#" className="transition hover:text-[#ba5d42]">Design</a>
          <a href="#" className="transition hover:text-[#ba5d42]">Travel</a>
          <a href="#" className="transition hover:text-[#ba5d42]">Food</a>
          <a href="#" className="transition hover:text-[#ba5d42]">About</a>
        </nav>
      </div>
    </header>
  );
}
