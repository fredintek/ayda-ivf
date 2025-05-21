"use client";
import PageLayout from "@/components/pages/PageLayout";
import { useGetPageBySlugQuery } from "@/redux/api/pageApiSlice";
import { useParams } from "next/navigation";
import React from "react";

type Props = {};

const page = (props: Props) => {
  const params = useParams();
  const { data: getPageBySlug } = useGetPageBySlugQuery(params?.slug as string);

  //   console.log("getPageBySlug", getPageBySlug);
  if (!getPageBySlug) return null;
  return (
    <>
      <PageLayout pageData={getPageBySlug} />
    </>
  );
};

export default page;
