import React from "react";
import { Link } from "@/i18n/navigation";

type Props = {
  name: string;
  slug?: string;
  subpage?: any[];
  openNestedNavLink?: string;
  setOpenNestedNavLink?: React.Dispatch<React.SetStateAction<string>>;
  desktopRef?: (el: HTMLDivElement | null) => void;
  mobileRef?: (el: HTMLDivElement | null) => void;
};

const NavLink = ({
  name,
  slug,
  subpage,
  setOpenNestedNavLink,
  openNestedNavLink,
  desktopRef,
  mobileRef,
}: Props) => {
  const isNavLinkOpen = openNestedNavLink === name;

  return (
    <>
      {subpage && subpage.length > 0 ? (
        <>
          {/* desktop */}
          <div
            ref={desktopRef}
            className="hidden md:block cursor-pointer relative group z-30"
          >
            <button
              onClick={() => setOpenNestedNavLink?.(isNavLinkOpen ? "" : name)}
              className="hover:text-ayda-pink-dark transition-colors duration-300 ease-in w-fit"
            >
              {name}
            </button>
            <div
              className={`${
                isNavLinkOpen ? "opacity-100 visible" : "opacity-0 invisible"
              } absolute top-[100%] bg-gray-200 rounded-md flex flex-col w-fit min-w-[200px] max-w-[400px] transition-opacity duration-300 ease-in`}
            >
              {subpage.map((page, idx: number) => (
                <Link
                  className="px-2 py-3 hover:bg-ayda-pink-dark hover:text-ayda-white transition-colors duration-300 ease-in rounded-md w-full"
                  key={idx}
                  href={page.slug}
                >
                  {page.name}
                </Link>
              ))}
            </div>
          </div>

          {/* mobile */}
          <div ref={mobileRef} className="block md:hidden">
            <button
              onClick={() => setOpenNestedNavLink?.(isNavLinkOpen ? "" : name)}
              className="hover:text-ayda-pink-dark transition-colors duration-300 ease-in w-fit"
            >
              {name}
            </button>
            <div
              className={`${
                isNavLinkOpen ? "max-h-[900px] opacity-100" : "opacity-0 h-0"
              } bg-gray-200 overflow-hidden rounded-md flex flex-col transition-all duration-300 ease-in`}
            >
              {subpage.map((page, idx: number) => (
                <Link className="px-2 py-3" key={idx} href={page.slug}>
                  {page.name}
                </Link>
              ))}
            </div>
          </div>
        </>
      ) : (
        <Link
          href={slug || "#"}
          className="hover:text-ayda-pink-dark transition-colors duration-300 ease-in"
        >
          {name}
        </Link>
      )}
    </>
  );
};

export default NavLink;
