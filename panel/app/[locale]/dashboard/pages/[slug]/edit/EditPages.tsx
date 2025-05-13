"use client";
import { useLazyGetPageBySlugQuery } from "@/redux/api/pagesApiSlice";
import { useLocale } from "next-intl";
import { useParams } from "next/navigation";
import React, { useEffect } from "react";

type Props = {};

const EditPages = (props: Props) => {
  const params = useParams();
  const locale = useLocale();

  //   console.log("params", params);

  const [getPageBySlugFn, { data: getPageBySlugData }] =
    useLazyGetPageBySlugQuery();

  useEffect(() => {
    if (params?.slug) {
      getPageBySlugFn(params?.slug as string);
    }
  }, [params?.slug]);

  console.log("getPageBySlugData", getPageBySlugData);

  return (
    <div className="min-h-full flex flex-col gap-5 md:gap-10">
      <section className="h-full bg-white rounded-lg p-4 overflow-y-auto">
        <p>Subpages Page Name</p>
      </section>

      <section className="h-full bg-white rounded-lg p-4 overflow-y-auto">
        <p>Sections Edit</p>
      </section>
    </div>
  );
};

export default EditPages;
