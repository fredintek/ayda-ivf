"use client";
import Image from "next/image";
import React, { useMemo } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMap, faPhone, faLink } from "@fortawesome/free-solid-svg-icons";
import {
  faFacebookF,
  faInstagram,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import { PoweredByNet } from "../icons/svg/icon";
import { Link } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import {
  useGetBasePagesQuery,
  useGetPageByTypeQuery,
} from "@/redux/api/pageApiSlice";
import { PageTypeEnum } from "@/constants/enum";

type Props = {};

const Footer = (props: Props) => {
  const t = useTranslations();
  const locale = useLocale();

  // get home data
  const { data: getPageByTypeHome } = useGetPageByTypeQuery(PageTypeEnum.HOME, {
    refetchOnFocus: true,
  });

  const { data: basePagesData } = useGetBasePagesQuery(undefined, {
    refetchOnFocus: true,
  });

  const homeData = useMemo(() => {
    return getPageByTypeHome?.home;
  }, [getPageByTypeHome?.home]);

  if (!homeData || !basePagesData) return null;
  return (
    <footer className="mt-auto bg-ayda-blue pt-6 flex flex-col gap-4">
      {/* top */}
      <div className="container grid grid-cols-1 sm:grid-cols-2 breakpoint-900:grid-cols-3 gap-5">
        {/* address */}
        <div className="bg-white rounded-md p-5 flex flex-col justify-center items-center w-full">
          <div className="w-8 h-8 md:w-10 md:h-10 rounded-md bg-ayda-pink-dark p-2 hover:bg-ayda-blue transition-colors duration-300 ease-in flex justify-center items-center my-2 md:my-4">
            <FontAwesomeIcon
              icon={faMap}
              className="text-white text-xl md:text-2xl"
            />
          </div>
          <div className="flex flex-col gap-2 md:gap-4 flex-1 items-center">
            <p className="text-ayda-dark capitalize text-lg md:text-[22px] font-medium text-center">
              {t("OUR_ADDRESS")}
            </p>
            <div className="flex flex-col gap-3 items-center">
              <div className="w-[65px] h-[65px] relative">
                <Image
                  alt="address-img"
                  className="w-full h-full object-cover"
                  fill
                  src="/images/address-img.png"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <p
                className="text-center text-base text-ayda-gray-dark"
                dangerouslySetInnerHTML={{
                  __html: homeData?.address[locale],
                }}
              />
            </div>
          </div>
        </div>

        {/* communication */}
        <div className="bg-white rounded-md p-5 flex flex-col justify-center items-center w-full">
          <div className="w-8 h-8 md:w-10 md:h-10 rounded-md bg-ayda-pink-dark p-2 hover:bg-ayda-blue transition-colors duration-300 ease-in flex justify-center items-center my-2 md:my-4">
            <FontAwesomeIcon
              icon={faPhone}
              className="text-white text-xl md:text-2xl"
            />
          </div>
          <div className="flex flex-col flex-1 gap-2 md:gap-4 items-center">
            <p className="text-ayda-dark capitalize text-lg md:text-[22px] font-medium">
              {t("COMMUNICATION")}
            </p>
            <div className="flex flex-col gap-2 items-center">
              <p className="text-base text-ayda-gray-dark capitalize">
                {t("PHONE")}:
                <a
                  href={`https://wa.me/${homeData?.phone}`}
                  target="_blank"
                  className="text-ayda-pink-light font-medium hover:text-ayda-pink-dark"
                >
                  {homeData?.phone}
                </a>
              </p>
              <p className="text-base text-ayda-gray-dark capitalize">
                {t("EMAIL")}:
                <a
                  href={`mailto:${homeData?.email}`}
                  className="text-ayda-pink-light lowercase font-medium hover:text-ayda-pink-dark"
                >
                  {homeData?.email}
                </a>
              </p>
              <div className="flex items-center gap-2 justify-center">
                {homeData?.facebook && (
                  <a
                    href={homeData?.facebook}
                    className="w-10 h-10 cursor-pointer rounded-md bg-ayda-pink-dark p-2 hover:bg-ayda-blue transition-colors duration-300 ease-in flex justify-center items-center"
                  >
                    <FontAwesomeIcon
                      icon={faFacebookF}
                      className="text-white text-2xl"
                    />
                  </a>
                )}

                {homeData?.instagram && (
                  <a
                    href={homeData?.instagram}
                    className="w-10 h-10 cursor-pointer rounded-md bg-ayda-pink-dark p-2 hover:bg-ayda-blue transition-colors duration-300 ease-in flex justify-center items-center"
                  >
                    <FontAwesomeIcon
                      icon={faInstagram}
                      className="text-white text-2xl"
                    />
                  </a>
                )}

                {homeData?.youtube && (
                  <a
                    href={homeData?.youtube}
                    className="w-10 h-10 cursor-pointer rounded-md bg-ayda-pink-dark p-2 hover:bg-ayda-blue transition-colors duration-300 ease-in flex justify-center items-center"
                  >
                    <FontAwesomeIcon
                      icon={faYoutube}
                      className="text-white text-2xl"
                    />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Access */}
        <div className="bg-white rounded-md p-5 flex flex-col justify-center items-center w-full">
          <div className="w-8 h-8 md:w-10 md:h-10 rounded-md bg-ayda-pink-dark p-2 hover:bg-ayda-blue transition-colors duration-300 ease-in flex justify-center items-center my-2 md:my-4">
            <FontAwesomeIcon
              icon={faLink}
              className="text-white text-xl md:text-2xl"
            />
          </div>
          <div className="flex flex-col flex-1 gap-2 md:gap-4 items-center">
            <p className="text-ayda-dark capitalize text-lg md:text-[22px] font-medium">
              {t("QUICK_ACCESS")}
            </p>
            <div className="flex flex-col gap-2 items-center">
              {basePagesData?.data
                ?.filter((item: any) => !(item?.subPages?.length > 0))
                ?.map((obj: any, idx: number) => (
                  <Link
                    key={idx}
                    href={obj?.type === PageTypeEnum.HOME ? "/" : obj.slug}
                    className="text-base text-ayda-pink-light font-medium hover:text-ayda-pink-dark capitalize"
                  >
                    {obj?.title[locale]}
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </div>

      {/* bottom */}
      <div className="flex flex-col md:flex-row justify-center items-center gap-1 py-4 bg-[#706F6F4F] text-ayda-gray-light">
        <p className="text-sm">© 2025 {t("ALL_RIGHTS_RESERVED")}</p>
        <span className="text-ayda-gray-light hidden md:inline-block">|</span>
        <PoweredByNet className="w-[180px] h-[18px] cursor-pointer" />
      </div>
    </footer>
  );
};

export default Footer;
