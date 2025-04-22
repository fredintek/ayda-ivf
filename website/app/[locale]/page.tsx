"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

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

export default function Home() {
  return (
    <div className="flex-1">
      <section
        id="hero"
        className="h-[calc(70dvh-80px)] md:h-[calc(100dvh-80px)] relative"
      >
        {/* swiper */}
        <Swiper
          className="mySwiper !w-full !h-full"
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
          Ayda ivf center
        </p>
      </section>
    </div>
  );
}
