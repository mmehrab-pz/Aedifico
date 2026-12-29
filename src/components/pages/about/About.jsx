import Image from "next/image";

export default function About() {
  return (
    <article className="relative z-10 max-h-[calc(100dvh-5rem)] w-[90%] max-w-6xl overflow-y-auto rounded-3xl border border-white/10 bg-black/50 px-6 py-8 text-white shadow-2xl backdrop-blur-xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:px-10 sm:py-10 lg:px-14">
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <div>
          <p className="mb-5 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-[#99ff00]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#99ff00]" />
            About Aedifico
          </p>
          <h1 className="max-w-xl text-4xl font-medium leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            Where ideas take shape and become <span className="test">reality.</span>
          </h1>
          <div className="mt-7 space-y-4 text-sm leading-7 text-white/70 sm:text-base">
            <p>
              Aedifico is a platform in development, designed to make building
              and managing websites simpler and more organized.
            </p>
            <p>
              The vision is to bring pages and content together in one workspace,
              helping creators spend less time managing complexity and more time
              bringing their ideas to life.
            </p>
          </div>
        </div>

        <figure className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
          <Image
            src="/images/Workspace.webp"
            alt="A creative workspace"
            className="aspect-[4/3] w-full object-cover"
            width={3000}
            height={2000}
            sizes="(max-width: 1024px) 90vw, 40vw"
          />
        </figure>
      </div>

      <div className="mt-8 border-t border-white/10 pt-5 text-center text-xs text-white/40 sm:mt-10">
        © 2026 Aedifico. All rights reserved. Created by Mehrab Poorzakaria.
      </div>
    </article>
  );
}
