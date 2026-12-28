import Image from "next/image";
import React from "react";

export default function About() {
  return (
    <div className="border border-white/10 w-[90%] lg:w-[80%] rounded-2xl bg-black/30 backdrop-blur-xl py-7">
      <h2 className="text-center capitalize text-4xl mb-5">
        Where Ideas Take <br /> Shape and Become
        <span className="test">Reality</span>.
      </h2>
      <div className="mt-10 w-full flex items-center flex-wrap">
        <section className="w-full px-5 lg:w-1/2">
          <p className="text-center leading-7 text-white/90">
            Aedifico is a modern platform designed to make website creation
            faster, simpler, and more efficient. It brings everything you need
            to design, structure, and manage your website together in one
            powerful workspace. Building a website shouldn't be a complicated or
            time-consuming process. Aedifico aims to simplify the entire
            experience by providing an organized environment where you can
            create pages, manage content, and shape your website around your
            vision — all without unnecessary complexity. Whether you're starting
            from scratch or managing an existing project, Aedifico gives you the
            flexibility and tools to build your digital presence with greater
            control and efficiency. Our vision is to make website development
            more accessible, flexible, and intuitive, helping creators and
            developers spend less time managing complexity and more time
            bringing their ideas to life.
          </p>
        </section>
        <section className="w-full px-5 lg:w-1/2">
          <figure className="flex overflow-hidden">
            <Image
              src="/images/Workspace.webp"
              alt="Image"
              className="inset-0 w-full object-contain rounded-2xl"
              width={3000}
              height={2000}
              loading="eager"
            />
          </figure>
        </section>
      </div>
      <div className="w-full mt-10 flex justify-center">
        <p className="text-center text-[13px] text-white/50">
          © 2026 Aedifico. All rights reserved. Created by Mehrab Poorzakaria.
        </p>
      </div>
    </div>
  );
}
