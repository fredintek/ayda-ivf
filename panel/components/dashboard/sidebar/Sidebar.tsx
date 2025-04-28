"use client";
import { useAppSelector } from "@/redux/store";
import React, { useEffect, useState } from "react";
import SidebarLink from "./SidebarLink";
import { sidebarData } from "./data";

type Props = {};

const Sidebar = (props: Props) => {
  const sidebarState = useAppSelector((state) => state.sidebar);
  const [footerHeight, setFooterHeight] = useState<number>(0);
  const [activeSidebarLink, setActiveSidebarLink] = useState<string>("");

  useEffect(() => {
    const footer = document.getElementById("footer");
    setFooterHeight(footer?.scrollHeight as number);
  }, []);

  return (
    <div
      style={{
        height: `calc(100dvh - ${60 + footerHeight}px)`,
      }}
      className={`${
        sidebarState.isOpen ? "translate-x-0" : "-translate-x-full"
      } transition-transform duration-300 ease-in z-30 w-[220px] p-4 fixed sm:relative sm:translate-x-0 overflow-y-auto flex flex-col gap-4 bg-ayda-white`}
    >
      {sidebarData?.map((data, idx: number) => (
        <SidebarLink
          key={idx}
          activeSidebarLink={activeSidebarLink}
          setActiveSidebarLink={setActiveSidebarLink}
          data={data}
        />
      ))}
    </div>
  );
};

export default Sidebar;
