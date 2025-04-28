"use client";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import React from "react";
import ProfileDropDown from "../profileDropdown/ProfileDropDown";
import { MenuOutlined } from "@ant-design/icons";
import { motion } from "framer-motion";
import { useAppDispatch } from "@/redux/store";
import { toggleSidebar } from "@/redux/slices/sidebar";

type Props = {};

const Navbar = (props: Props) => {
  const dispatch = useAppDispatch();
  return (
    <nav
      style={{
        boxShadow:
          "rgba(0, 0, 0, 0.02) 0px 1px 3px 0px, rgba(27, 31, 35, 0.15) 0px 0px 0px 1px",
      }}
      className="bg-ayda-white sticky top-0 z-50"
    >
      {/* desktop navbar */}
      <div className="container h-[60px] flex items-center justify-between">
        {/* left */}
        <Link
          href="/"
          className="relative w-[80px] h-[40px] md:w-[125px] md:h-[65px]"
        >
          <Image
            src="/images/ayda-logo.png"
            fill
            alt="ayda-logo"
            className="w-full h-full object-fill"
            priority
          />
        </Link>

        {/* right */}
        <div className="flex items-center gap-4">
          <ProfileDropDown />
          <motion.div
            whileTap={{ scale: 0.9 }}
            className="block sm:hidden w-fit h-fit"
            onClick={() => dispatch(toggleSidebar(undefined))}
          >
            <MenuOutlined className="text-sm text-ayda-gray-dark" />
          </motion.div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
