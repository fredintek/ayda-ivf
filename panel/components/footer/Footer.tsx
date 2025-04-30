import React from "react";
import PoweredByNet from "../icons/svgs/PoweredByNet";

type Props = {};

const Footer = (props: Props) => {
  return (
    <footer id="footer" className="mt-auto h-[60px]">
      <div className="flex flex-col md:flex-row justify-center items-center gap-1 bg-black/10 text-ayda-gray-dark h-full">
        <p className="text-xs md:text-sm">© 2025 All rights reserved</p>
        <span className="text-ayda-gray-light hidden md:inline-block">|</span>
        <PoweredByNet className="w-[180px] h-[18px] cursor-pointer" />
      </div>
    </footer>
  );
};

export default Footer;
