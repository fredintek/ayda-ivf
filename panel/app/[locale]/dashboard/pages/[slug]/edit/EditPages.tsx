"use client";
import { useLazyGetPageBySlugQuery } from "@/redux/api/pagesApiSlice";
import { useParams } from "next/navigation";
import React, { useEffect } from "react";
import EditSinglePage from "@/components/pages/EditSinglePage";
import { ConfigProvider } from "antd";
import PageSectionDisplay from "@/components/pages/PageSectionDisplay";

type Props = {};

const EditPages = (props: Props) => {
  const params = useParams();

  const [getPageBySlugFn, { data: getPageBySlugData }] =
    useLazyGetPageBySlugQuery();

  useEffect(() => {
    if (params?.slug) {
      getPageBySlugFn(params?.slug as string);
    }
  }, [params?.slug]);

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
        <EditSinglePage data={getPageBySlugData} />

        <PageSectionDisplay
          data={getPageBySlugData}
          getPageBySlugFn={getPageBySlugFn}
        />
      </ConfigProvider>
    </div>
  );
};

export default EditPages;
