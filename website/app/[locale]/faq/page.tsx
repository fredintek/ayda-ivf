import Faq from "@/components/faq/Faq";
import React from "react";
import { FaqData } from "./data";

type Props = {};

const page = (props: Props) => {
  return (
    <div className="">
      {/* elite big image */}
      <div
        style={{
          backgroundImage: `url('/images/elitebig.jpg')`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
        className="bg-red-400 w-full aspect-[16/7] md:aspect-[16/5] max-h-[400px]"
      ></div>

      {/* content */}
      <div className="container flex flex-col gap-5 py-5 md:py-10">
        {/* subpage title */}
        <p className="text-ayda-blue text-lg md:text-xl text-center uppercase font-medium">
          faq
        </p>

        {/* question and answers */}
        <div className="w-full flex flex-col gap-4">
          {FaqData.map((item, idx: number) => (
            <Faq key={idx} question={item.question} answer={item.answer} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default page;
