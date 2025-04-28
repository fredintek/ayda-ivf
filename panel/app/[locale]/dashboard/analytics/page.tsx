"use client";
import SectionBuilder from "@/components/sectionBuilder/SectionBuilder";
import React from "react";

type Props = {};

const page = (props: Props) => {
  return (
    <div className="">
      <section className="min-h-[400px] bg-white rounded-lg p-4">
        <SectionBuilder />
      </section>
    </div>
  );
};

export default page;
