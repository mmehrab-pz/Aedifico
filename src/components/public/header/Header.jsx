"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import Navbar from "./Navbar";
import { AvatarDropdown } from "./AvatarDropdown";
import LoginBtn from "./LoginBtn";
import RegisterBtn from "./RegisterBtn";

export default function Header() {
  const [user, setUser] = useState()
  return (
    <header
      className={
        "w-[60%] h-15 flex justify-between items-center relative z-1 mx-auto"
      }
    >
      <div>
        <h2 className="capitalize text-2xl">aedifico</h2>
      </div>
      <nav>
        <Navbar />
      </nav>
      <div className="flex">
        {user ? (
          <AvatarDropdown />
        ) : (
          <div className="flex gap-1">
            <LoginBtn></LoginBtn>
            <RegisterBtn />
          </div>
        )}
      </div>
    </header>
  );
}
