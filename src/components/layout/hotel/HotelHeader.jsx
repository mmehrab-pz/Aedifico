import React from "react";
import { Plus,ClipboardMinus  } from 'lucide-react';
import { Button } from "@/components/dashboard-ui/button";

export default function HotelHeader() {
  return (
    <header className=" flex justify-between items-center mb-4">
      <h2 className={"capitalize text-[24px] font-bold text-foreground"}>
        hotel management
      </h2>
      <section className={'flex gap-2.5'}>
        <Button variant="outline" size="lg" className={'capitalize bg-primary! text-primary-foreground!'}>
          <Plus /> add new
        </Button>
        <Button variant="outline" size="lg" className={'capitalize'}>
          <ClipboardMinus /> report
        </Button>
      </section>
    </header>
  );
}

