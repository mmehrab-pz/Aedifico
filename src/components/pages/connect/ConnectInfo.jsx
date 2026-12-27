import React from "react";
import { connectList } from "@/config/navigation";

export default function ConnectInfo() {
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
              className="border border-white/10 rounded-[10px] flex items-center px-2.5 py-3 hover:bg-[#99ff00] hover:text-black hover:ml-5 transition-all duration-250 ease-in mb-2.5"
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
