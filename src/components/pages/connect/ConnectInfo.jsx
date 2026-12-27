"use client";

import React from "react";

import { connectList } from "@/config/navigation";
import { toast } from "sonner";

export default function ConnectInfo() {
  const copyText = async (e) => {
    const text = e.currentTarget.innerText;

    try {
      await navigator.clipboard.writeText(text);

      toast.success("Text copied to clipboard.");
    } catch (error) {
      toast.error("Failed to copy text.");
    }
  };
  return (
    <>
      <h3 className="capitalize text-3xl">contact us</h3>
      <p className="text-white/60 text-[15px] mt-2">
        Have a question, an idea, or feedback? We'd love to hear from you. Feel
        free to reach out!
      </p>
      <div className="mt-10">
        {connectList.map((item, i) => {
          const Icon = item.icon;
          return (
            <div
              key={i}
              onClick={copyText}
              className="border cursor-pointer border-white/10 rounded-[10px] flex items-center px-2.5 py-3 hover:bg-[#99ff00] hover:text-black hover:ml-5 transition-all duration-250 ease-in mb-2.5"
            >
              <span>
                <Icon />
              </span>
              <p className={"ml-2.5 text-[15px]"}>{item.content}</p>
            </div>
          );
        })}
      </div>
    </>
  );
}
