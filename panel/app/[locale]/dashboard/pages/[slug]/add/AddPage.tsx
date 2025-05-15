"use client";
import FaqBuilder from "@/components/faqBuilder/FaqBuilder";
import SectionBuilder from "@/components/sectionBuilder/SectionBuilder";
import { PageTypeEnum } from "@/constants/enums";
import { useLazyGetPageBySlugQuery } from "@/redux/api/pagesApiSlice";
import { ConfigProvider } from "antd";
import { useLocale } from "next-intl";
import { useParams } from "next/navigation";
import React, { useEffect } from "react";

type Props = {};

const AddPage = (props: Props) => {
  const params = useParams();
  const locale = useLocale();

  const [getPageBySlugFn, { data: getPageBySlugData }] =
    useLazyGetPageBySlugQuery();

  useEffect(() => {
    if (params?.slug) {
      getPageBySlugFn(params?.slug as string);
    }
  }, [params?.slug]);

  //   console.log("getPageBySlugData", getPageBySlugData);

  return (
    <div className="min-h-full flex flex-col gap-5 md:gap-10">
      <ConfigProvider
        theme={{
          token: {
            colorPrimary: "#f46197",
          },
          components: {
            Table: {
              headerColor: "#000",
              colorText: "#595959",
            },
          },
        }}
      >
        <section className="h-full bg-white rounded-lg p-4 overflow-y-auto">
          <p className="mb-3 font-bold capitalize text-lg md:text-xl text-center">
            {getPageBySlugData?.title[locale]}
          </p>

          {getPageBySlugData?.type === PageTypeEnum.FAQ ? (
            <FaqBuilder pageId={getPageBySlugData?.id} />
          ) : (
            <SectionBuilder pageId={getPageBySlugData?.id} />
          )}
        </section>
      </ConfigProvider>
    </div>
  );
};

export default AddPage;
