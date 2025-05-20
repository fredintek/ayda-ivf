import { useLocale } from "next-intl";
import React from "react";
import DynamicContentRender from "../DynamicContentRender";
import { PageTypeEnum } from "@/constants/enum";

type Props = {
  pageData: any;
};

const Default = ({ pageData }: Props) => {
  const locale = useLocale();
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
          <p>TÜP BEBEK TEDAVİSİ İŞLEMİ ÜCRETİ: 3.500 €</p>
          <p>KALAN EMBRİYOLARIN SAKLANMASI: YILLIK 600€</p>
        </div>
      )}
    </div>
  );
};

export default Default;
