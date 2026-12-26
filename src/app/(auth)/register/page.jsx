import RegisterForm from "@/components/layout/register/RegisterForm";
import { Button } from "@/components/ui/button";
import Puls from "@/components/ui/Puls";
import React from "react";
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';


export default function page() {
  return (
    <main className="flex h-dvh justify-center items-center relative">
      <div className="graph"></div>
      <Button className={"absolute z-10 top-10 left-10"} nativenativeButton={false} render={<Link href={'/'} />}>
          <ArrowLeft />
      </Button>
      <RegisterForm></RegisterForm>
      <Puls></Puls>
    </main>
  );
}
