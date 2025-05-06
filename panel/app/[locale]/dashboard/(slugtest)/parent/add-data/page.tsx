"use client";
import FaqBuilder from "@/components/faqBuilder/FaqBuilder";
import SectionBuilder from "@/components/sectionBuilder/SectionBuilder";
import React from "react";

type Props = {};

const page = (props: Props) => {
  return (
    <div className="min-h-full flex flex-col gap-5 md:gap-10">
      <section className="h-full bg-white rounded-lg p-4 overflow-y-auto">
        <p className="mb-2 capitalize text-lg md:text-xl font-bold text-center">
          PAGE NAME
        </p>
        {/* either display default add component or faq add based on the page type */}
        <SectionBuilder />
        <FaqBuilder />
      </section>
    </div>
  );
};

export default page;
