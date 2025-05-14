"use client";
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

  console.log("getSectionBySlugData", getSectionBySlugData);

  return (
    <div>
      <p>page</p>
    </div>
  );
};

export default page;
