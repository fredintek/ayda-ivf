"use client";
import FaqBuilderEdit from "@/components/faqBuilder/FaqBuilderEdit";
import SectionBuilderEdit from "@/components/sectionBuilder/SectionBuilderEdit";
import React from "react";

type Props = {};

const page = (props: Props) => {
  return (
    <div className="min-h-full flex flex-col gap-5 md:gap-10">
      <section className="h-full bg-white rounded-lg p-4 overflow-y-auto">
        <p className="mb-2 capitalize text-lg md:text-xl font-bold text-center">
          PAGE NAME
        </p>
        {/* either display default edit component or faq edit based on the page type */}
        <SectionBuilderEdit />
        <FaqBuilderEdit />
      </section>
    </div>
  );
};

export default page;
