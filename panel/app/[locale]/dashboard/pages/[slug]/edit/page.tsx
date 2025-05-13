import React from "react";
import EditPages from "./EditPages";
import { GetStaticPaths } from "next";
import { PageTypeEnum } from "@/constants/enums";

// This tells Next.js which slugs to pre-render
export const getStaticPaths: GetStaticPaths = async () => {
  const pages = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/pages/all`
  ).then((res) => res.json());

  const paths = pages.data
    .filter(
      (page: any) =>
        page.subPages.length === 0 && page.type !== PageTypeEnum.HOME
    )
    .map((page: any) => ({
      params: { slug: page.slug },
    }));

  return {
    paths,
    fallback: false,
  };
};

const page = () => {
  return <EditPages />;
};

export default page;
