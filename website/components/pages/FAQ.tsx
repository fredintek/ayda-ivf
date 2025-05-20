import { useLocale } from "next-intl";
import React from "react";
import Faq from "../faq/Faq";

type Props = {
  pageData: any;
};

const FAQ = ({ pageData }: Props) => {
  const locale = useLocale();
  return (
    <div className="container flex flex-col gap-5 py-5 md:py-10">
      {/* subpage title */}
      <p className="text-ayda-blue text-lg md:text-xl text-center uppercase font-medium">
        {pageData?.title[locale]}
      </p>

      {/* question and answers */}
      <div className="w-full flex flex-col gap-4">
        {pageData?.sections.map((item: any, idx: number) => (
          <Faq key={idx} question={item.title} answer={item.description} />
        ))}
      </div>
    </div>
  );
};

export default FAQ;
