import { Link } from "@/i18n/navigation";
import React from "react";

type Props = {
  name: string;
  slug?: string;
  subpage?: any[];
  openMobileAccordion?: string;
  setOpenMobileAccordion?: React.Dispatch<React.SetStateAction<string>>;
};

const NavLink = ({
  name,
  slug,
  subpage,
  setOpenMobileAccordion,
  openMobileAccordion,
}: Props) => {
  const isMobileLinkOpen = openMobileAccordion === name;
  return (
    <>
      {subpage && subpage.length > 0 ? (
        <>
          {/* desktop */}
          <div className="hidden md:block cursor-pointer relative group">
            <p className="hover:text-ayda-pink-dark transition-colors duration-300 ease-in w-fit">
              {name}
            </p>
            <div className="opacity-0 invisible group-hover:opacity-100 group-hover:visible absolute top-[100%] bg-gray-200 rounded-md flex flex-col w-fit min-w-[200px] max-w-[400px] transition-opacity duration-300 ease-in">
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
          <div className="block md:hidden">
            <p
              onClick={() =>
                setOpenMobileAccordion &&
                setOpenMobileAccordion(isMobileLinkOpen ? "" : name)
              }
              className="hover:text-ayda-pink-dark transition-colors duration-300 ease-in w-fit"
            >
              {name}
            </p>
            <div
              className={`${
                isMobileLinkOpen ? "max-h-[900px] opacity-100" : "opacity-0 h-0"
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
