import { useLocale, useTranslations } from "next-intl";
import React from "react";
import DynamicContentRender from "../DynamicContentRender";
import { PageTypeEnum } from "@/constants/enum";
import { formatPrice } from "@/utils/helpers";

type Props = {
  pageData: any;
};

const Default = ({ pageData }: Props) => {
  const locale = useLocale();
  const t = useTranslations();
  return (
    <div className="container flex flex-col gap-5 py-5 md:py-10">
      {/* subpage title */}
      <p className="text-ayda-blue text-lg md:text-xl text-center uppercase font-medium">
        {pageData?.title[locale]}
      </p>

      {/* contents container */}
      <div className="flex flex-col gap-7 md:gap-10">
        {pageData?.sections?.map((section: any, idx: number) => {
          return <DynamicContentRender key={idx} sectionObj={section} />;
        })}
      </div>

      {/* treatment notice */}
      {pageData?.type === PageTypeEnum.TREATMENT && (
        <div className="flex flex-col items-center font-semibold text-sm uppercase">
          <p>
            {pageData?.title[locale]}{" "}
            {pageData?.treatment?.priceType[locale] ?? t("PROCESSING_FEE")}:{" "}
            {formatPrice(locale, Number(pageData?.treatment?.price))}
          </p>
          <p>
            {t("STORAGE_OF_REMAINING_EMBRYOS")}: {t("YEARLY")}{" "}
            {formatPrice(locale, 600)}
          </p>
        </div>
      )}
    </div>
  );
};

export default Default;
