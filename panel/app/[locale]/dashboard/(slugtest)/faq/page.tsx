"use client";
import FaqBuilder from "@/components/faqBuilder/FaqBuilder";
import FaqBuilderEdit from "@/components/faqBuilder/FaqBuilderEdit";
import { useTranslations } from "next-intl";
import React from "react";

const page = () => {
  const t = useTranslations();
  return (
    <div className="min-h-full flex flex-col gap-5 md:gap-10">
      <section className="h-full bg-white rounded-lg p-4 overflow-y-auto">
        <FaqBuilder />
      </section>

      <section className="h-full bg-white rounded-lg p-4 overflow-y-auto">
        <p className="mb-3 font-bold capitalize text-lg md:text-xl">
          {t("EDIT_FAQ")}
        </p>
        <FaqBuilderEdit />
      </section>
    </div>
  );
};

export default page;
