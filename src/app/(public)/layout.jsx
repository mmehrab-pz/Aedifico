import Header from "@/components/public/header/Header";
import React from "react";

export default function PublicLayout({ children }) {
  return (
    <>
      <video autoPlay loop muted playsInline preload="metadata" className={'absolute top-0 left-0 cover'}>
        <source src="/vid/hero_bg.mp4" type="video/mp4" />
      </video>
      <Header />
      <main>{children}</main>
    </>
  );
}
