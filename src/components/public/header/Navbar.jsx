"use client";
import React from "react";

import Link from "next/link";
import { navLinks } from "@/config/navigation";
import {
  NavigationMenu,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuItem
} from "@/components/ui/navigation-menu";


export default function Navbar() {
  return (
    <NavigationMenu>
      <NavigationMenuList className={"gap-5"}>
        {navLinks.map((link, i) => {
          return (
            <NavigationMenuItem key={i}>
              <NavigationMenuLink asChild>
                <Link
                  href={link.href}
                  className={"capitalize text-white text-[15px]"}
                >
                  {link.title}
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          );
        })}
      </NavigationMenuList>
    </NavigationMenu>
  );
}
