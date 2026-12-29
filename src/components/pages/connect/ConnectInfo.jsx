"use client";

import { Copy } from "lucide-react";
import { toast } from "sonner";
import { connectList } from "@/config/navigation";

export default function ConnectInfo() {
  const copyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success("Copied to clipboard.");
    } catch {
      toast.error("Failed to copy. Please try again.");
    }
  };

  return (
    <section>
      <p className="mb-5 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-[#99ff00]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#99ff00]" />
        Get in touch
      </p>
      <h1 className="max-w-lg text-4xl font-medium leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
        Let’s build something <span className="test">better.</span>
      </h1>
      <p className="mt-6 max-w-md text-sm leading-7 text-white/70 sm:text-base">
        Have a question, an idea, or feedback? We’d love to hear from you.
        Choose a way to get in touch below.
      </p>
      <div className="mt-8 space-y-2">
        {connectList.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.content}
              type="button"
              onClick={() => copyText(item.content)}
              aria-label={`Copy ${item.content}`}
              className="group flex w-full items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-left text-sm text-white/80 transition-colors hover:border-[#99ff00]/30 hover:bg-white/[0.06] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#99ff00]"
            >
              <Icon className="h-4 w-4 shrink-0 text-[#99ff00]" aria-hidden="true" />
              <span className="min-w-0 flex-1 break-all">{item.content}</span>
              <Copy className="h-4 w-4 shrink-0 text-white/40 transition-colors group-hover:text-white" aria-hidden="true" />
            </button>
          );
        })}
      </div>
      <p className="mt-3 text-xs text-white/40">Click to copy contact details.</p>
    </section>
  );
}
