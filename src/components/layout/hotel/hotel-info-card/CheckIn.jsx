import React from "react";
import {   Clock, EllipsisVertical } from "lucide-react";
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

export default function CheckIn() {
  return (
    <div className={`bg-linear-to-tr p-6 border border-cyan-950 rounded-[12px] from-[color-mix(in_oklab,var(--color-cyan-950)_40%,transparent)] to-[color-mix(in_oklab,var(--color-cyan-900)_40%,transparent)]`}>
      <div className="flex justify-between items-center mb-4">
        <span
          className={`w-10 h-10 rounded-[12px] bg-cyan-800 flex justify-center items-center`}
        >
          <Clock />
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
      <h6 className={'text-[14px] font-normal capitalize text-muted-foreground'}>Today's check-in</h6>
      <h3 className={`text-[30px] font-semibold capitalize text-cyan-500`}>200</h3>
      <h6 className={'text-[14px] font-normal capitalize text-muted-foreground'}>Unit Number: 1,000</h6>
    </div>
  );
}

