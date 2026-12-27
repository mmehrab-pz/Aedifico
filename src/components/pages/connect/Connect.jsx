import React from "react";

import ConnectForm from "./ConnectForm";
import ConnectInfo from "./ConnectInfo";
import { Button } from "@/components/ui/button";
import GithubIcon from "@/components/icons/GithubIcon";
import Link from "next/link";
export default function Connect() {
  return (
    <div className="border border-white/10 w-[90%] lg:w-[70%] rounded-2xl bg-black/30 backdrop-blur-xl py-7">
      <h2 className="text-center capitalize text-4xl mb-10">
        We're Here to <span className="test">Help</span> You Build Better.
      </h2>
      <div className="w-full flex">
        <section className=" w-1/2 px-5">
          <ConnectInfo />
        </section>
        <section className="w-1/2 px-5">
          <ConnectForm />
        </section>
      </div>
      {/* <div className="w-full mt-10 px-5 flex gap-2.5 *:capitalize *:bg-[#99ff00] *:hover:bg-[#375c00] *:hover:text-white/90">
          <Button size="sm" nativeButton={false}  render={<Link target="_blank" href="https://github.com/mmehrab-pz" />}>
              github
          </Button>
          <Button size="sm" nativeButton={false}  render={<Link target="_blank" href="https://pourzakaria.com/" />}>
              website
          </Button>
          <Button size="sm" nativeButton={false}  render={<Link target="_blank" href="https://pourzakaria.com/" />}>
              linkedin
          </Button>
      </div> */}
      <div className="w-full mt-10 flex justify-center">
        <p className="text-center text-[13px] text-white/50">
          © 2026 Aedifico. All rights reserved. Created by Mehrab Poorzakaria.
        </p>
      </div>
    </div>
  );
}
