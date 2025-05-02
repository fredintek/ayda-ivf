"use client";
import { useTranslations } from "next-intl";
import React from "react";

type Props = {};

const Location = (props: Props) => {
  const t = useTranslations();
  return (
    <section className="h-full bg-white rounded-lg p-4 overflow-y-auto">
      <p className="mb-3 font-bold capitalize text-lg md:text-xl">
        {t("LOCATION_SECTION")}
      </p>
    </section>
  );
};

export default Location;
