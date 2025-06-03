"use client";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import ProfileDropDown from "../profileDropdown/ProfileDropDown";
import { MenuOutlined } from "@ant-design/icons";
import { motion } from "framer-motion";
import { useAppDispatch } from "@/redux/store";
import { toggleSidebar } from "@/redux/slices/sidebar";
import LanguageSwitcher from "./LanguageSwitcher";
import { useTranslations } from "next-intl";

type Props = {};

const Navbar = (props: Props) => {
  const dispatch = useAppDispatch();
  const t = useTranslations();
  const [openSwitcher, setOpenSwitcher] = useState<boolean>(false);
  const languageSwitcherRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;

      const clickOutsideLangSwitcher =
        languageSwitcherRef.current?.contains(target);

      if (!clickOutsideLangSwitcher) {
        setOpenSwitcher(false);
      }
    };
    document.addEventListener("click", handleClickOutside);

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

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
          href="/dashboard/analytics"
          className="relative w-[80px] h-[40px] md:w-[125px] md:h-[65px] aydalogo transition-all ease-in duration-300"
        >
          <Image
            src="/images/ayda-logo.png"
            fill
            alt="ayda-logo"
            className="w-full h-full object-fill"
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </Link>

        {/* right */}
        <div className="flex items-center gap-4">
          <ProfileDropDown />
          <LanguageSwitcher
            ref={languageSwitcherRef}
            openSwitcher={openSwitcher}
            setOpenSwitcher={setOpenSwitcher}
          />
          <motion.div
            whileTap={{ scale: 0.9 }}
            className="w-fit h-fit cursor-pointer"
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
