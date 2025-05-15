"use client";
import FaqBuilderEdit from "@/components/faqBuilder/FaqBuilderEdit";
import SectionBuilderEdit from "@/components/sectionBuilder/SectionBuilderEdit";
import { PageTypeEnum } from "@/constants/enums";
import { useLazyGetSectionByIdQuery } from "@/redux/api/sectionApiSlice";
import { useParams } from "next/navigation";
import React, { useEffect } from "react";

type Props = {};

const page = (props: Props) => {
  const params = useParams();

  const [getSectionBySlugFn, { data: getSectionBySlugData }] =
    useLazyGetSectionByIdQuery();

  useEffect(() => {
    if (params?.id) {
      getSectionBySlugFn(Number(params?.id));
    }
  }, [params?.id]);

  return (
    <div className="min-h-full flex flex-col gap-5 md:gap-10">
      <section className="h-full bg-white rounded-lg p-4 overflow-y-auto">
        {getSectionBySlugData?.type === PageTypeEnum.FAQ ? (
          <FaqBuilderEdit defaultData={getSectionBySlugData} />
        ) : (
          <SectionBuilderEdit defaultData={getSectionBySlugData} />
        )}
      </section>
    </div>
  );
};

export default page;
