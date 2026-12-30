import React from "react";
import {   LogOut, EllipsisVertical } from "lucide-react";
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

export default function CheckOut() {
  return (
    <div className={`bg-linear-to-tr p-6 border border-green-950 rounded-[12px] from-[color-mix(in_oklab,var(--color-green-950)_40%,transparent)] to-[color-mix(in_oklab,var(--color-green-900)_40%,transparent)]`}>
      <div className="flex justify-between items-center mb-4">
        <span
          className={`w-10 h-10 rounded-[12px] bg-green-800 flex justify-center items-center`}
        >
          <LogOut />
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
      <h6 className={'text-[14px] font-normal capitalize text-muted-foreground'}>Today check-out</h6>
      <h3 className={`text-[30px] font-semibold capitalize text-green-500`}>34</h3>
      <h6 className={'text-[14px] font-normal capitalize text-muted-foreground'}>Unit Number: 520</h6>
    </div>
  );
}

