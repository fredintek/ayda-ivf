"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";
import { useLocale, useTranslations } from "next-intl";
import { useGetPageByTypeQuery } from "@/redux/api/pageApiSlice";
import { PageTypeEnum } from "@/constants/enum";
import { useMemo } from "react";
import Link from "next/link";

export default function Home() {
  const t = useTranslations();
  const locale = useLocale();

  // get home data
  const { data: getPageByTypeHome } = useGetPageByTypeQuery(PageTypeEnum.HOME, {
    refetchOnFocus: true,
  });

  const homeData = useMemo(() => {
    return getPageByTypeHome?.home;
  }, [getPageByTypeHome?.home]);

  // get treatments
  const { data: getPageByTypeTreatment } = useGetPageByTypeQuery(
    PageTypeEnum.TREATMENT,
    {
      refetchOnFocus: true,
    }
  );

  const treatmentData = useMemo(() => {
    return getPageByTypeTreatment?.subPages;
  }, [getPageByTypeTreatment?.subPages]);

  if (!homeData || !treatmentData) return null;

  return (
    <div className="flex-1">
      {/* HERO SECTION */}
      <section className="h-[calc(70dvh-80px)] md:h-[calc(100dvh-80px)] relative">
        {/* swiper */}
        <Swiper
          className="mySwiper !w-full !h-full !z-30"
          modules={[Autoplay]}
          loop={true}
          autoplay={{
            delay: 7000,
            disableOnInteraction: false,
            pauseOnMouseEnter: false,
          }}
        >
          {homeData?.hero.map((item: string, idx: number) => (
            <SwiperSlide key={idx} className="w-full h-full">
              <div
                style={{
                  backgroundImage: `url('/images/dots.png'), url(${process.env.NEXT_PUBLIC_API_UPLOADS}${item})`,
                  backgroundRepeat: "repeat, no-repeat",
                  backgroundPosition: "top left, center",
                  backgroundSize: "auto, cover",
                }}
                className="w-full h-full"
              ></div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* hero description */}
        <div className="z-30 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <p className="text-sm breakpoint-500:text-base md:text-xl text-ayda-pink-light text-center">
            {homeData?.shortText[locale]}
          </p>
          <p className="text-2xl breakpoint-500:text-3xl md:text-6xl text-ayda-pink-dark text-center font-medium">
            {homeData?.title[locale]}
          </p>
        </div>

        {/* opening hours weekday */}
        <p className="z-30 font-medium uppercase absolute top-1/2 right-0 -translate-y-1/2 text-xs md:text-xl text-ayda-white tracking-[5px] rotate-90 translate-x-[calc(50%-16px)] breakpoint-500:translate-x-[calc(50%-24px)] md:translate-x-[calc(50%-28px)] whitespace-nowrap">
          {homeData?.weekdayHours[locale]}
        </p>

        <div className="flex flex-col sm:flex-row gap-1 items-start sm:gap-0 sm:justify-between absolute bottom-[5px] border w-full px-4">
          {/* ayda name stamp */}
          <p className="z-30 capitalize text-xs md:text-sm text-ayda-white font-medium">
            {t("AYDA_IVF_CENTER")}
          </p>

          {/* opening hours weekend */}
          {homeData?.weekendHours &&
            Object.keys(homeData?.weekendHours).length > 0 && (
              <p className="z-30 capitalize text-xs md:text-sm text-ayda-white font-medium">
                {homeData?.weekendHours[locale]}
              </p>
            )}
        </div>
      </section>

      {/* WELCOME SECTION */}
      <section className="py-7 md:py-14">
        <div className="container flex flex-col lg:flex-row gap-8 lg:gap-4 lg:items-center">
          {/* left */}
          <div className="lg:flex-[0.4] flex items-center justify-center">
            <div
              style={{
                background:
                  "radial-gradient(circle at center, rgba(30, 170, 207, 1), rgba(240, 143, 178, 1) 45%, rgba(250, 250, 250, 0) 65%)",
              }}
              className="w-full max-w-[400px] lg:max-w-none aspect-square relative"
            >
              <Image
                unoptimized
                style={{ filter: "drop-shadow(0px 4px 4px black)" }}
                fill
                src={`${process.env.NEXT_PUBLIC_API_UPLOADS}${homeData?.welcomeImages[0]}`}
                alt="ayda-ceo"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                priority
                className="w-full h-full object-contain rounded-br-[37%] rounded-bl-[37%]"
              />
            </div>
          </div>

          {/* right */}
          <div className="lg:flex-[0.6]">
            <p className="text-sm md:text-base text-ayda-pink-dark uppercase text-center font-medium">
              {t("AYDA_IVF_WEBSITE")}
            </p>
            <p className="text-ayda-black capitalize text-2xl md:text-3xl font-medium tracking-wide text-center mb-2">
              {t("WELCOME")}
            </p>
            <div
              className="text-sm md:text-base text-ayda-gray-dark"
              dangerouslySetInnerHTML={{
                __html: homeData?.welcomeDescription[locale],
              }}
            />
            <p className="text-ayda-black capitalize text-xl md:text-2xl font-medium text-right mt-3">
              {homeData?.welcomeFullName}
            </p>
            <p
              className="text-sm md:text-base text-ayda-pink-dark capitalize text-right font-medium"
              dangerouslySetInnerHTML={{
                __html: homeData?.welcomeOccupation[locale],
              }}
            />
          </div>
        </div>
      </section>

      {/* HOME TREATMENT SECTION */}
      <section className="py-7 md:py-14">
        <div
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(255, 255, 255, 0.68), rgba(255, 255, 255, 0.68)), url('/images/logoonly.svg')",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
            backgroundSize: "auto 80%",
          }}
          className="container flex flex-col items-center"
        >
          <p className="text-sm md:text-base text-ayda-pink-dark uppercase text-center font-medium">
            {/* {t("MOST_FREQUENTLY")} */}
            {homeData?.treatmentSubTitle[locale]}
          </p>
          <p className="text-ayda-black capitalize text-2xl md:text-3xl font-medium tracking-wide text-center mb-2">
            {/* {t("OUR_TREATMENT_METHOD")} */}
            {homeData?.treatmentTitle[locale]}
          </p>
          <div
            className="text-sm md:text-base text-ayda-gray-dark text-center"
            dangerouslySetInnerHTML={{
              __html: homeData?.treatmentDescription[locale],
            }}
          />

          <div className="flex gap-4 justify-center items-center flex-wrap max-w-[700px] mx-auto mt-6">
            {treatmentData.map((treatment: any, idx: number) => (
              <Link
                href={treatment?.slug}
                key={idx}
                className="text-xs md:text-sm text-ayda-gray-dark font-medium flex gap-1 items-center"
              >
                <FontAwesomeIcon
                  icon={faCheck}
                  className="text-ayda-pink-dark"
                />
                <p className="text-center hover:text-ayda-pink-dark transition-colors duration-300 ease-in cursor-pointer">
                  {treatment?.title[locale]}
                </p>
              </Link>
            ))}
          </div>

          <Link
            href={"/communication"}
            className="bg-ayda-pink-dark px-5 md:px-8 py-2 md:py-4 rounded-full cursor-pointer hover:bg-ayda-blue transition-colors duration-300 ease-in mt-4 md:mt-6 flex items-center justify-center"
          >
            <span className="text-sm md:text-base text-ayda-white capitalize font-medium">
              {t("CONTACT_US")}
            </span>
          </Link>
        </div>
      </section>

      {/* HOME SHOWCASE SECTION */}
      <section className="py-7 md:py-14">
        <div
          style={{
            backgroundImage: `url('/images/showcase.png')`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
          className="w-full aspect-[16/11] md:aspect-[16/6]"
        />
      </section>
    </div>
  );
}
