"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { motion } from "framer-motion";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";
import { useTranslations } from "next-intl";

const heroData = [
  {
    image: "/images/hero-1.png",
  },
  {
    image: "/images/hero-2.jpg",
  },
  {
    image: "/images/hero-3.jpg",
  },
  {
    image: "/images/hero-4.jpg",
  },
  {
    image: "/images/hero-5.jpg",
  },
];

const treatments = [
  {
    name: "In vitro fertilization (IVF)-ICSI",
    href: "#",
  },
  {
    name: "Embryo Genetic Screening (NGS, Single Gene)",
    href: "#",
  },
  {
    name: "Egg Donation",
    href: "#",
  },
  {
    name: "Sex Selection (PGD)",
    href: "#",
  },
  {
    name: "Sperm Donation",
    href: "#",
  },
  {
    name: "Egg Freezing",
    href: "#",
  },
  {
    name: "Embryo Donation",
    href: "#",
  },
  {
    name: "Surrogacy",
    href: "#",
  },
  {
    name: "Ovarian & Endometrial PRP",
    href: "#",
  },
  {
    name: "Embryo Genetic Screening (PGD)",
    href: "#",
  },
];

export default function Home() {
  const t = useTranslations();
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
          {heroData.map((item, idx: number) => (
            <SwiperSlide key={idx} className="w-full h-full">
              <div
                style={{
                  backgroundImage: `url('/images/dots.png'), url(${item.image})`,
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
            Come to us to have you
          </p>
          <p className="text-2xl breakpoint-500:text-4xl md:text-7xl text-ayda-pink-dark max-w-[650px] text-center font-medium">
            Let's give the best gift
          </p>
        </div>

        {/* opening hours */}
        <p className="z-30 font-medium uppercase absolute top-1/2 right-0 -translate-y-1/2 text-xs breakpoint-500:text-base md:text-xl text-ayda-white tracking-[5px] rotate-90 translate-x-[calc(50%-16px)] breakpoint-500:translate-x-[calc(50%-24px)] md:translate-x-[calc(50%-28px)] whitespace-nowrap">
          Monday - Friday: 9:00 - 14:00
        </p>

        {/* ayda stamp */}
        <p className="z-30 capitalize absolute bottom-4 left-4 text-xs breakpoint-500:text-base md:text-xl text-ayda-white font-medium">
          {t("AYDA_IVF_CENTER")}
        </p>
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
                style={{ filter: "drop-shadow(0px 4px 4px black)" }}
                fill
                src="/images/ayda-ceo.png"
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
            <div className="text-sm md:text-base text-ayda-gray-dark">
              Our clinic, located in the center of Nicosia, the capital of
              Northern Cyprus, is part of Elite Hospital and has been working
              tirelessly for years to help you achieve pregnancy. We are here to
              help all individuals who apply to our clinic with the desire to
              have a child, to the extent that science allows, with many
              techniques and methods, and with our most modern, innovative and
              state-of-the-art infrastructure . I first started my 8-year
              professional life in IVF in Wiesbaden, Germany. For me, continuing
              my profession within the framework of ethical rules has always
              been above all else since the day I first took IVF. I understood
              how sacred and meaningful my profession was from the first day I
              transferred my first patient and shared her joy of pregnancy. It
              is a great responsibility for the person in front of you to trust
              you and choose you, and it requires dedication and work. You
              embark on a meaningful and important journey with the patient .
              You laugh and cry together. Your patient is stressed; you are the
              one who will provide the most beautiful and most accurate
              consolation. Your patient is anxious; you are the one who is by
              her side and understands her. Your patient has gone through all
              these processes and the pregnancy test day has come; you are the
              one who will share this great excitement with her. You will share
              her biggest and most important secret and hope . That is why it is
              very important to be sincere, truthful and honest with your
              patient . At the end of the day, the beautiful results of mutual
              efforts, being able to give our patients eternal happiness by
              giving them children, the prayers and thanks they read to you
              every time they look at their children are priceless feelings.
              When a person shares all these feelings, they draw the right path
              for their patients to get pregnant and steps are taken to achieve
              success with mutual understanding and effort. Here lies the answer
              to the question my patients have been asking for years, 'How can
              you be so successful and positive?' We receive our energy from you
              and give it back to you. I can't thank enough each and every
              individual who chooses us for believing and trusting us and
              walking together on this path . If you haven't met us yet and want
              to embark on the IVF journey, let's take this step together. Let's
              take you one step further to become a family.
            </div>
            <p className="text-ayda-black capitalize text-xl md:text-2xl font-medium text-right mt-3">
              Tanyel felek, ms
            </p>
            <p className="text-sm md:text-base text-ayda-pink-dark capitalize text-right font-medium">
              Ayda ivf team director & embryology laboratory manager
            </p>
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
            {t("MOST_FREQUENTLY")}
          </p>
          <p className="text-ayda-black capitalize text-2xl md:text-3xl font-medium tracking-wide text-center mb-2">
            {t("OUR_TREATMENT_METHOD")}
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark text-center">
            Before you visit Ayda IVF Team, be sure to take a look at our
            treatment methods that we have prepared especially for you, with
            every detail carefully considered, so that you can have more
            detailed information about your treatment. Here, you will have the
            opportunity to examine your suitable treatment more closely and get
            detailed information. After reviewing our treatments, please
            remember that we are just a phone call away for any questions you
            may have. We look forward to meeting you and providing you with
            professional assistance so that you can have a healthy baby.
          </div>

          <div className="flex gap-4 justify-center items-center flex-wrap max-w-[700px] mx-auto mt-6">
            {treatments.map((treatment, idx: number) => (
              <div
                key={idx}
                className="text-xs md:text-sm text-ayda-gray-dark font-medium flex gap-1 items-center"
              >
                <FontAwesomeIcon
                  icon={faCheck}
                  className="text-ayda-pink-dark"
                />
                <p className="text-center hover:text-ayda-pink-dark transition-colors duration-300 ease-in cursor-pointer">
                  {treatment.name}
                </p>
              </div>
            ))}
          </div>

          <motion.button
            whileTap={{ scale: 0.9 }}
            className="bg-ayda-pink-dark px-5 md:px-8 py-2 md:py-4 rounded-full cursor-pointer hover:bg-ayda-blue transition-colors duration-300 ease-in mt-4 md:mt-6 flex items-center justify-center"
          >
            <span className="text-sm md:text-base text-ayda-white capitalize font-medium">
              {t("CONTACT_US")}
            </span>
          </motion.button>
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
