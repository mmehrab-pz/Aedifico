"use client";
import Link from "next/link";
import { Button } from "../ui/button";
import useAuth from "@/hooks/auth/useAuth";

export default function Home() {
  const { isAuthenticated, isLoading } = useAuth();
  return (
    <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center justify-center px-5 py-10">
      <h1 className="text-center text-5xl font-medium leading-[1.1] tracking-tight text-white sm:text-6xl lg:text-8xl">
        Structure Ideas <br /> Into <span className="test">Reality</span>
      </h1>
      <p className="mt-6 max-w-xl text-center text-base leading-7 text-white/75 sm:mt-8 sm:text-lg">
        Create modern websites faster with Aedifico. Design, structure, and
        manage every page from a single powerful platform.
      </p>
      <div className="mt-8 flex w-full max-w-xs flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row">
        {isLoading ? null : isAuthenticated ? (
          <Button
            size="lg"
            nativeButton={false} render={<Link href="/dashboard" />}
            className="h-11 bg-[#99ff00] px-6 text-base capitalize text-black hover:bg-[#b3ff40]"
          >
            go to dashboard
          </Button>
        ) : (
          <Button
            size="lg"
            className="h-11 bg-[#99ff00] px-6 text-base capitalize text-black hover:bg-[#b3ff40]"
          >
            click to start
          </Button>
        )}
        <Button
          size="lg"
          variant="secondary"
          className="h-11 px-6 text-base capitalize"
        >
          github repository
        </Button>
      </div>
    </div>
  );
}
