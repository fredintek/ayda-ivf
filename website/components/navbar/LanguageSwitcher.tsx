import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { usePathname, useRouter } from "@/i18n/navigation";
import { useSearchParams } from "next/navigation";

type Props = {};

const LanguageSwitcher = (props: Props) => {
  const [openSwitcher, setOpenSwitcher] = useState(false);
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const switcherLabelRef = useRef<HTMLParagraphElement>(null);

  const queryParams = searchParams
    ? Object.fromEntries(searchParams.entries())
    : {};

  const siteLocales = routing.locales.map((value) => ({
    label: value.toLocaleUpperCase(),
    value,
  }));

  const switchLocale = (newLocale: string) => {
    if (newLocale === locale) return;

    router.replace({ pathname, query: queryParams }, { locale: newLocale });
  };

  useEffect(() => {
    const handleClickOutside = (ev: MouseEvent) => {
      if (
        switcherLabelRef &&
        !switcherLabelRef.current?.contains(ev.target as Node)
      ) {
        setOpenSwitcher(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div ref={switcherLabelRef} className="cursor-pointer relative group z-50">
      <motion.p
        whileTap={{ scale: 0.9 }}
        onClick={() => setOpenSwitcher(!openSwitcher)}
        className="hover:text-ayda-pink-dark transition-colors duration-300 ease-in w-fit text-sm md:text-base"
      >
        {siteLocales.find((item) => item.value === locale)?.label}
      </motion.p>
      <div
        className={`${
          openSwitcher ? "opacity-100 visible" : "opacity-0 invisible"
        } z-30 absolute top-[100%] right-0 bg-gray-200 rounded-md flex flex-col min-w-[60px] transition-opacity duration-300 ease-in`}
      >
        {siteLocales.map((item) => (
          <motion.p
            onClick={() => {
              setOpenSwitcher(false);
              switchLocale(item.value);
            }}
            key={item.value}
            whileTap={{ scale: 0.9 }}
            className="px-2 py-3 hover:bg-ayda-pink-dark hover:text-ayda-white transition-colors duration-300 ease-in rounded-md w-full"
          >
            {item.value}
          </motion.p>
        ))}
      </div>
    </div>
  );
};

export default LanguageSwitcher;
