"use client";
import { faPhone } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import React, { useEffect, useMemo, useRef, useState } from "react";
import NavLink from "./NavLink";
import Hamburger from "./Hamburger";
import { motion } from "framer-motion";
import { Link } from "@/i18n/navigation";
import LanguageSwitcher from "./LanguageSwitcher";
import { usePathname } from "next/navigation";
import {
  useGetBasePagesQuery,
  useGetPageByTypeQuery,
} from "@/redux/api/pageApiSlice";
import { useLocale, useTranslations } from "next-intl";
import { PageTypeEnum } from "@/constants/enum";
import { extraPages } from "@/constants/pages";

type Props = {};

const Navbar = (props: Props) => {
  const locale = useLocale();
  const t = useTranslations();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState<boolean>(false);
  const [openSwitcher, setOpenSwitcher] = useState<boolean>(false);
  const hamburgerRef = useRef<HTMLDivElement>(null);
  const [openNestedNavLink, setOpenNestedNavLink] = useState<string>("");
  const desktopNavLinkRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mobileNavLinkRefs = useRef<(HTMLDivElement | null)[]>([]);
  const languageSwitcherMobileRef = useRef<HTMLDivElement | null>(null);
  const languageSwitcherDesktopRef = useRef<HTMLDivElement | null>(null);

  const { data: basePagesData } = useGetBasePagesQuery(undefined, {
    refetchOnFocus: true,
  });

  // get home data
  const { data: getPageByTypeHome } = useGetPageByTypeQuery(PageTypeEnum.HOME, {
    refetchOnFocus: true,
  });

  const homeData = useMemo(() => {
    return getPageByTypeHome?.home;
  }, [getPageByTypeHome?.home]);

  // navLinks
  const memoizedBasePages = useMemo(() => {
    return (
      basePagesData?.data
        ?.filter((obj: any) => obj.type !== PageTypeEnum.HOME)
        ?.map((data: any) => ({
          id: data?.id,
          name: data?.title[locale],
          type: data?.type,
          slug: data?.subPages?.length > 0 ? null : data.slug,
          subpage: data?.subPages
            ? data?.subPages?.map((subData: any) => ({
                id: subData?.id,
                name: subData?.title[locale],
                type: subData?.type,
                slug: subData.slug,
              }))
            : null,
        })) || []
    ); // Fallback to empty array if undefined
  }, [basePagesData?.data, locale]);

  const navLinks = [
    ...memoizedBasePages,
    ...(extraPages?.map((page: any) => ({
      id: page?.id,
      name: t(page?.name),
      type: page?.type,
      slug: page?.subPages?.length > 0 ? null : page.slug,
      subpage: page?.subPages
        ? page?.subPages?.map((subData: any) => ({
            id: subData?.id,
            name: t(page?.name),
            type: subData?.type,
            slug: subData.slug,
          }))
        : null,
    })) ?? []),
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 300);
    };

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      const clickedInsideDesktopDropdown = desktopNavLinkRefs.current.some(
        (ref) => ref?.contains(target)
      );

      const clickedInsideMobileDropdown = mobileNavLinkRefs.current.some(
        (ref) => ref?.contains(target)
      );

      if (!clickedInsideDesktopDropdown && !clickedInsideMobileDropdown) {
        setOpenNestedNavLink("");
      }

      const clickOutsideLangSwitcherMobile =
        languageSwitcherMobileRef.current?.contains(target);

      const clickOutsideLangSwitcherDesktop =
        languageSwitcherDesktopRef.current?.contains(target);

      if (!clickOutsideLangSwitcherMobile && !clickOutsideLangSwitcherDesktop) {
        setOpenSwitcher(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    document.addEventListener("click", handleClickOutside);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    setOpenNestedNavLink("");
    setIsNavOpen(false);
  }, [pathname]);

  return (
    <nav
      className={`sticky top-0 shadow-md bg-white/60 backdrop-blur-[30px] h-[80px] z-50 ${
        scrolled ? "border-b-2 border-ayda-pink-light" : ""
      }`}
    >
      {/* desktop version */}
      <div className="container h-full flex items-center justify-between">
        {/* left */}
        <Link
          href="/"
          className="relative w-[125px] h-[65px] aydalogo transition-all ease-in duration-300"
        >
          <Image
            src="/images/ayda-logo.png"
            fill
            alt="ayda-logo"
            className="w-full h-full object-contain"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            priority
          />
        </Link>

        {/* right */}
        <div className="hidden md:flex items-center gap-6">
          <ul className="flex items-center gap-6 text-ayda-black capitalize">
            {navLinks?.map((link: any, idx: number) => (
              <NavLink
                key={idx}
                name={link.name}
                slug={link.slug}
                subpage={link.subpage}
                openNestedNavLink={openNestedNavLink}
                setOpenNestedNavLink={setOpenNestedNavLink}
                desktopRef={(el) => (desktopNavLinkRefs.current[idx] = el)}
              />
            ))}
          </ul>
          <a
            target="_blank"
            href={`https://wa.me/${homeData?.phone}`}
            className="w-8 h-8 cursor-pointer rounded-md bg-ayda-pink-dark p-2 hover:bg-ayda-blue transition-colors duration-300 ease-in flex justify-center items-center my-2 md:my-4"
          >
            <FontAwesomeIcon
              icon={faPhone}
              className="text-white text-sm md:text-lg"
            />
          </a>
          {/* language switcher */}
          <LanguageSwitcher
            ref={languageSwitcherDesktopRef}
            openSwitcher={openSwitcher}
            setOpenSwitcher={setOpenSwitcher}
          />
        </div>

        <div className="md:hidden flex items-center gap-1">
          {/* language switcher */}
          <LanguageSwitcher
            ref={languageSwitcherMobileRef}
            openSwitcher={openSwitcher}
            setOpenSwitcher={setOpenSwitcher}
          />

          {/* hamburger */}
          <Hamburger
            ref={hamburgerRef}
            data={{ isNavOpen, setIsNavOpen, setOpenNestedNavLink }}
          />
        </div>
      </div>

      {/* mobile version */}
      <div
        className={`z-50 bg-white absolute top-[80px] left-0 w-full h-[calc(100dvh-80px)] overflow-y-auto transition-transform duration-300 ease-in ${
          isNavOpen ? "translate-x-0" : "-translate-x-full"
        } flex flex-col py-4`}
      >
        <ul className="container flex flex-col gap-3 text-ayda-black capitalize">
          {navLinks?.map((link: any, idx: number) => (
            <NavLink
              key={idx}
              name={link.name}
              slug={link.slug}
              subpage={link.subpage}
              openNestedNavLink={openNestedNavLink}
              setOpenNestedNavLink={setOpenNestedNavLink}
              mobileRef={(el) => (mobileNavLinkRefs.current[idx] = el)}
            />
          ))}
        </ul>
        <a
          target="_blank"
          href={`https://wa.me/${homeData?.phone}`}
          className="w-[90%] mt-auto mx-auto cursor-pointer rounded-md bg-ayda-pink-dark p-2 hover:bg-ayda-blue transition-colors duration-300 ease-in flex justify-center items-center gap-2"
        >
          <FontAwesomeIcon icon={faPhone} className="text-white text-sm" />
          <p className="text-white text-sm">{homeData?.phone}</p>
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
