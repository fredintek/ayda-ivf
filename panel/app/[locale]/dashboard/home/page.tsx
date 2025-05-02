"use client";
import { DeleteOutlined } from "@ant-design/icons";
import { ConfigProvider, Popconfirm } from "antd";
import React from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import Hero from "@/sections/home/Hero";
import Welcome from "@/sections/welcome/Welcome";
import Info from "@/sections/info/Info";
import Location from "@/sections/location/Location";

type Props = {};

const home = (props: Props) => {
  const t = useTranslations();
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
        <Hero />

        {/* welcome section */}
        <Welcome />

        {/* location section */}
        <Location />

        {/* info section */}
        <Info />
      </ConfigProvider>
    </div>
  );
};

export default home;
