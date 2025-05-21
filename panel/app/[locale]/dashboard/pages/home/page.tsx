"use client";
import { ConfigProvider } from "antd";
import React, { useEffect } from "react";
import Hero from "@/sections/home/Hero";
import Welcome from "@/sections/welcome/Welcome";
import Info from "@/sections/info/Info";
import Location from "@/sections/location/Location";
import { useLazyGetPageByTypeQuery } from "@/redux/api/homeApiSlice";
import { PageTypeEnum } from "@/constants/enums";
import HomeTreatment from "@/sections/homeTreatment/HomeTreatment";

type Props = {};

const home = (props: Props) => {
  const [getPageByTypeFn, { data: getPageByTypeData }] =
    useLazyGetPageByTypeQuery();

  useEffect(() => {
    getPageByTypeFn(PageTypeEnum.HOME);
  }, []);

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
        {/* hero section */}
        <Hero
          defaultData={getPageByTypeData?.home}
          getPageByTypeFn={getPageByTypeFn}
        />

        {/* welcome section */}
        <Welcome
          defaultData={getPageByTypeData?.home}
          getPageByTypeFn={getPageByTypeFn}
        />

        {/* Home Treatment section */}
        <HomeTreatment
          defaultData={getPageByTypeData?.home}
          getPageByTypeFn={getPageByTypeFn}
        />

        {/* location section */}
        {/* <Location /> */}

        {/* info section */}
        <Info
          defaultData={getPageByTypeData?.home}
          getPageByTypeFn={getPageByTypeFn}
        />
      </ConfigProvider>
    </div>
  );
};

export default home;
