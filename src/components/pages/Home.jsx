'use client'
import { Button } from "../ui/button";

export default function Home() {
  return (
    <div className="w-[80%] mx-auto relative z-10 flex flex-col items-center justify-center mt-30">
      <h2 className="text-[92px] font-medium text-center text-white">
        Structure Ideas <br /> Into <span className="test">Reality</span>
      </h2>
      <p className={"text-[20px] w-[40%] text-center mt-10 text-white"}>
        Create modern websites faster with Aedifico. Design, structure, and
        manage every page from a single powerful platform.
      </p>
      <div className="flex gap-2">
        <Button size="lg" className={"text-[18px] p-4 py-5 mt-10 capitalize bg-[#66A703]"}>
          click to start
        </Button>
        <Button
          size="lg"
          variant="secondary"
          className={"text-[18px] p-4 py-5 mt-10 capitalize"}
        >
          github repository
        </Button>
      </div>
    </div>
  );
}
