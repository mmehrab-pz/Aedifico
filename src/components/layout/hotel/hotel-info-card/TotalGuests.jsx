import React from "react";
import {   Users, EllipsisVertical } from "lucide-react";
import { Button } from "@/components/dashboard-ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/dashboard-ui/dropdown-menu"

export default function TotalGuests() {
  return (
    <div className={`bg-linear-to-tr p-6 border border-pink-950 rounded-[12px] from-[color-mix(in_oklab,var(--color-pink-950)_40%,transparent)] to-[color-mix(in_oklab,var(--color-pink-900)_40%,transparent)]`}>
      <div className="flex justify-between items-center mb-4">
        <span
          className={`w-10 h-10 rounded-[12px] bg-pink-800 flex justify-center items-center`}
        >
          <Users />
        </span>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button className={'bg-transparent text-white w-8 h-8 flex justify-center items-center hover:bg-[#00000052]'}>
                <EllipsisVertical />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>View Details</DropdownMenuItem>
            <DropdownMenuItem>Export</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <h6 className={'text-[14px] font-normal capitalize text-muted-foreground'}>Total guests</h6>
      <h3 className={`text-[30px] font-semibold capitalize text-pink-500`}>3432</h3>
      <h6 className={'text-[14px] font-normal capitalize text-muted-foreground'}>Unit Number: 152</h6>
    </div>
  );
}

