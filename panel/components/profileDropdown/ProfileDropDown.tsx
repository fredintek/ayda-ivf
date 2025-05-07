"use client";
import { DownOutlined, LogoutOutlined, UserOutlined } from "@ant-design/icons";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useLogoutMutation } from "@/redux/api";
import { useAppSelector } from "@/redux/store";

type Props = {};

const ProfileDropDown = (props: Props) => {
  const [isOpen, setIsOpen] = useState(false);
  const profileDropdownRef = useRef<HTMLDivElement>(null);
  const profileDropdownControlRef = useRef<HTMLDivElement>(null);
  const authState = useAppSelector((state) => state.auth);

  const [logout] = useLogoutMutation();

  const handleLogout = async () => {
    try {
      await logout(undefined).unwrap();
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    const handleClickOutside = (ev: MouseEvent) => {
      const target = ev.target as Node;
      const isContains =
        profileDropdownControlRef.current &&
        profileDropdownControlRef.current.contains(target);
      if (!isContains) {
        setIsOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  return (
    <div ref={profileDropdownControlRef} className="relative z-50">
      {/* top */}
      <motion.div
        onClick={() => setIsOpen(!isOpen)}
        whileTap={{ scale: 0.9 }}
        className="flex items-center gap-1 cursor-pointer"
      >
        {/* logo */}
        <div className="relative w-7 h-7 md:w-10 md:h-10">
          <Image
            className="h-full w-full object-cover"
            src="/images/logoonly.svg"
            fill
            alt="logo"
            priority
          />
        </div>

        {/* username */}
        <p className="text-xs md:text-sm">
          {authState.user?.firstname ||
            authState.user?.lastname ||
            authState.user?.email}
        </p>
        {/* arrow down */}
        <DownOutlined className="text-ayda-gray-dark text-xs mt-[2px] md:mt-1" />
      </motion.div>

      {/* bottom */}
      <div
        ref={profileDropdownRef}
        style={{
          maxHeight: isOpen ? profileDropdownRef.current?.scrollHeight : 0,
          boxShadow: isOpen
            ? "rgba(0, 0, 0, 0.02) 0px 1px 3px 0px, rgba(27, 31, 35, 0.15) 0px 0px 0px 1px"
            : "none",
        }}
        className={`transition-all duration-300 ease-in overflow-hidden absolute w-full min-w-[150px] max-w-[200px] top-full flex flex-col gap-2 z-50 bg-white`}
      >
        {/* <motion.div
          whileTap={{ scale: 0.9 }}
          className="p-2 flex gap-3 items-center cursor-pointer hover:bg-ayda-pink-light hover:text-ayda-white transition-colors duration-300 ease-in text-xs md:text-sm"
        >
          <UserOutlined />
          <p>Profile</p>
        </motion.div> */}

        <motion.div
          whileTap={{ scale: 0.9 }}
          onClick={handleLogout}
          className="p-2 flex gap-3 items-center cursor-pointer hover:bg-ayda-pink-light hover:text-ayda-white transition-colors duration-300 ease-in text-xs md:text-sm"
        >
          <LogoutOutlined />
          <p>Logout</p>
        </motion.div>
      </div>
    </div>
  );
};

export default ProfileDropDown;
