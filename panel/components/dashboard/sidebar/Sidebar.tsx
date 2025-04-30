"use client";
import { useAppSelector } from "@/redux/store";
import React, { useState } from "react";
import SidebarLink from "./SidebarLink";
import { sidebarData } from "./data";

type Props = {};

const Sidebar = (props: Props) => {
  const sidebarState = useAppSelector((state) => state.sidebar);
  const [activeSidebarLink, setActiveSidebarLink] = useState<string>("");

  return (
    <div
      style={{
        height: `calc(100dvh - ${60 + 60}px)`,
      }}
      className={`
    fixed md:relative z-30 overflow-y-auto flex flex-col gap-4 bg-ayda-white
    transition-all duration-300 ease-in
    ${
      sidebarState.isOpen
        ? "translate-x-0 md:w-[220px] md:p-4 md:visible"
        : "-translate-x-full md:w-0 md:p-0 md:invisible"
    }
    w-[220px] p-4 md:translate-x-0
  `}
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
