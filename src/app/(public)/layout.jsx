import Header from "@/components/public/header/Header";
import React from "react";
import Puls from "@/components/ui/Puls";

export default function PublicLayout({ children }) {
  return (
    <>
      <video autoPlay loop muted playsInline preload="metadata" className={'absolute top-0 left-0 cover'}>
        <source src="/vid/hero_bg.mp4" type="video/mp4" />
      </video>
      <Header></Header>
      <main className="*:relative h-full flex items-center justify-center">{children}</main>
      <Puls />
    </>
  );
}
