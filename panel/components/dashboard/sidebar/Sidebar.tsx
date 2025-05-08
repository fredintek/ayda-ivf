"use client";
import { useAppSelector } from "@/redux/store";
import React, { useState } from "react";
import SidebarLink from "./SidebarLink";
import { sidebarData } from "./data";
import { useTranslations } from "next-intl";

type Props = {};

const Sidebar = (props: Props) => {
  const t = useTranslations();
  const sidebarState = useAppSelector((state) => state.sidebar);
  const [activeSidebarLink, setActiveSidebarLink] = useState<string>("");
  return (
    <div
      className={`h-screen-minus-60 md:h-screen-minus-120 flex flex-col gap-4 fixed md:relative z-30 bg-ayda-white
        transition-all duration-300 ease-in ${
          sidebarState.isOpen
            ? "translate-x-0 md:w-[220px] md:p-4 md:visible"
            : "-translate-x-full md:w-0 md:p-0 md:invisible"
        }
        w-[220px] p-4 md:translate-x-0`}
    >
      <div className="overflow-y-auto flex-1">
        <div className="flex flex-col gap-4">
          {sidebarData?.map((data, idx: number) => (
            <SidebarLink
              key={idx}
              activeSidebarLink={activeSidebarLink}
              setActiveSidebarLink={setActiveSidebarLink}
              data={data}
            />
          ))}
        </div>
      </div>
      {/* <div
        className={`transition-all duration-500 ease-in-out flex items-center ${
          sidebarState.isOpen
            ? "translate-x-0 opacity-100 max-w-[220px]"
            : "-translate-x-full opacity-0 max-w-0"
        }`}
      >
        <motion.button
          type="button"
          whileTap={{ scale: 0.9 }}
          className="bg-ayda-blue text-white py-[7px] px-[11px] rounded-[8px] w-full flex justify-center items-center gap-2"
        >
          <PlusOutlined />
          <p className="font-medium">{t("ADD_PAGE")}</p>
        </motion.button>
      </div> */}
    </div>
  );
};

export default Sidebar;
