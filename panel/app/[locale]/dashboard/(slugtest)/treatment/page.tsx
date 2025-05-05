"use client";
import SectionBuilder from "@/components/sectionBuilder/SectionBuilder";
import TreatmentBuilder from "@/components/treatments/TreatmentBuilder";
import TreatmentBuilderEdit from "@/components/treatments/TreatmentBuilderEdit";
import { useTranslations } from "next-intl";
import React from "react";

const page = () => {
  const t = useTranslations();
  return (
    <div className="min-h-full flex flex-col gap-5 md:gap-10">
      <section className="h-full bg-white rounded-lg p-4 overflow-y-auto">
        <p className="mb-3 font-bold capitalize text-lg md:text-xl">
          TREATMENT NAME
        </p>

        <TreatmentBuilder />
      </section>

      <section className="h-full bg-white rounded-lg p-4 overflow-y-auto">
        <p className="mb-3 font-bold capitalize text-lg md:text-xl">
          EDIT TREATMENT NAME
        </p>
        <TreatmentBuilderEdit />
      </section>

      <section className="h-full bg-white rounded-lg p-4 overflow-y-auto">
        <SectionBuilder />
      </section>
    </div>
  );
};

export default page;
