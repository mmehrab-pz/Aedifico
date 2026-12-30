"use client";

import { LayoutDashboard, LogOut, Settings, UserRound } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import useAuth from "@/hooks/auth/useAuth";
import Link from "next/link";

export function AvatarDropdown() {
  const { user, logout } = useAuth();
  const name = user?.username?.trim() || "User";
  const initials = name.slice(0, 2).toUpperCase();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            aria-label="Open account menu"
            className="size-10 rounded-full border border-white/15 bg-white/5 p-1 hover:border-[#99ff00]/50 hover:bg-white/10"
          />
        }
      >
        <Avatar className="size-full">
          <AvatarFallback className="bg-[#99ff00]/15 text-xs font-semibold text-[#99ff00]">
            {initials}
          </AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        sideOffset={10}
        className="w-64 max-w-[calc(100vw-2rem)] rounded-2xl border border-white/10 bg-[#111311]/95 p-2 text-white shadow-2xl backdrop-blur-xl"
      >
        <DropdownMenuGroup>
          <DropdownMenuLabel className="flex items-center gap-3 px-3 py-3 font-normal">
            <Avatar className="size-10 border border-[#99ff00]/20">
              <AvatarFallback className="bg-[#99ff00]/15 text-sm font-semibold text-[#99ff00]">
                {initials}
              </AvatarFallback>
            </Avatar>
            <span className="min-w-0">
              <span className="block truncate text-sm font-medium text-white">
                {name}
              </span>
              {user?.email && (
                <span className="block truncate text-xs text-white/50">
                  {user.email}
                </span>
              )}
            </span>
          </DropdownMenuLabel>
          <DropdownMenuSeparator className="my-1 bg-white/10" />
          <DropdownMenuItem className="cursor-pointer gap-3 rounded-lg px-3 py-2.5 text-white/75 focus:bg-white/10 focus:text-white">
            <UserRound className="text-[#99ff00]" /> Profile
          </DropdownMenuItem>
          <DropdownMenuItem render={<Link href="/dashboard" />} className="cursor-pointer gap-3 rounded-lg px-3 py-2.5 text-white/75 focus:bg-white/10 focus:text-white">
            <LayoutDashboard className="text-[#99ff00]" /> Dashboard
          </DropdownMenuItem>
          <DropdownMenuItem className="cursor-pointer gap-3 rounded-lg px-3 py-2.5 text-white/75 focus:bg-white/10 focus:text-white">
            <Settings className="text-[#99ff00]" /> Settings
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator className="my-1 bg-white/10" />
        <DropdownMenuItem
          variant="destructive"
          onClick={logout}
          className="cursor-pointer gap-3 rounded-lg px-3 py-2.5 text-red-400 focus:bg-red-400/10 focus:text-red-400"
        >
          <LogOut /> Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
