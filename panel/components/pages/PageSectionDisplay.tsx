import { useTranslations } from "next-intl";
import React from "react";

type Props = {};

const PageSectionDisplay = (props: Props) => {
  const t = useTranslations();
  return (
    <section className="h-full bg-white rounded-lg p-4 overflow-y-auto">
      <p className="mb-3 font-bold capitalize text-lg md:text-xl text-center">
        {t("SECTIONS")}
      </p>
    </section>
  );
};

export default PageSectionDisplay;
