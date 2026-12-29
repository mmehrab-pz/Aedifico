import ConnectForm from "./ConnectForm";
import ConnectInfo from "./ConnectInfo";

export default function Connect() {
  return (
    <article className="relative z-10 max-h-[calc(100dvh-5rem)] w-[90%] max-w-6xl overflow-y-auto rounded-3xl border border-white/10 bg-black/50 px-6 py-8 text-white shadow-2xl backdrop-blur-xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:px-10 sm:py-10 lg:px-14">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <ConnectInfo />
        <ConnectForm />
      </div>
      <div className="mt-8 border-t border-white/10 pt-5 text-center text-xs text-white/40 sm:mt-10">
        © 2026 Aedifico. All rights reserved. Created by Mehrab Poorzakaria.
      </div>
    </article>
  );
}
