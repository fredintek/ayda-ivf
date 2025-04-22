"use client";
import React, { forwardRef } from "react";
import { motion } from "framer-motion";

type Props = {
  data: {
    isNavOpen: boolean;
    setIsNavOpen: React.Dispatch<React.SetStateAction<boolean>>;
    setOpenMobileAccordion: React.Dispatch<React.SetStateAction<string>>;
  };
};

const Hamburger = forwardRef<HTMLDivElement, Props>(({ data }: Props, ref) => {
  return (
    <motion.div
      ref={ref}
      whileTap={{ scale: 0.9 }}
      onClick={() => {
        data.setIsNavOpen(!data.isNavOpen);
        data.setOpenMobileAccordion("");
      }}
      className="flex md:hidden flex-col gap-[6px] w-fit cursor-pointer ml-6"
    >
      <span
        className={`h-[1.5px] w-6 bg-ayda-pink-dark rounded-md ${
          data.isNavOpen ? "rotate-45 translate-y-[8px]" : ""
        } transition-all duration-300 ease-in-out`}
      ></span>
      <span
        className={`h-[1.5px] w-6 bg-ayda-pink-dark rounded-md transition-all duration-300 ease-in-out ${
          data.isNavOpen
            ? "opacity-0 invisible pointer-events-none"
            : "opacity-100 visible"
        }`}
      ></span>
      <span
        className={`h-[1.5px] w-6 bg-ayda-pink-dark rounded-md transition-all duration-300 ease-in-out ${
          data.isNavOpen ? "-rotate-45 -translate-y-[7px]" : ""
        }`}
      ></span>
    </motion.div>
  );
});

export default Hamburger;
