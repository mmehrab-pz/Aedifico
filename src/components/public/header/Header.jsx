"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import Navbar from "./Navbar";
import { AvatarDropdown } from "./AvatarDropdown";
import LoginBtn from "./LoginBtn";
import RegisterBtn from "./RegisterBtn";
import Link from "next/link";
import { Menu } from "lucide-react";
import { navLinks } from "@/config/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import useAuth from "@/hooks/auth/useAuth";

export default function Header() {
  const { isAuthenticated, isLoading } = useAuth();
  return (
    <header
      className={
        "relative z-20 mx-auto flex h-15 w-[90%] max-w-6xl shrink-0 items-center justify-between gap-3"
      }
    >
      <div>
        <h2 className="capitalize text-2xl">aedifico</h2>
      </div>
      <nav className="hidden md:block" aria-label="Main navigation">
        <Navbar />
      </nav>
      <div className="flex items-center gap-2">
        {isLoading ? null : isAuthenticated ? (
          <AvatarDropdown />
        ) : (
          <div className="flex gap-1">
            <LoginBtn />
            <RegisterBtn />
          </div>
        )}
        <div className="md:hidden">
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Open navigation menu"
                  className="border-white/15 bg-black/40 text-white"
                />
              }
            >
              <Menu />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-40">
              {navLinks.map((link) => (
                <DropdownMenuItem
                  key={link.href}
                  render={<Link href={link.href} />}
                  className="cursor-pointer capitalize"
                >
                  {link.title}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
