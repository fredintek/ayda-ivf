import Image from "next/image";
import React from "react";

type Props = {};

const page = (props: Props) => {
  return (
    <div className="">
      {/* elite big image */}
      <div
        style={{
          backgroundImage: `url('/images/elitebig.jpg')`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
        className="bg-red-400 w-full aspect-[16/7] md:aspect-[16/5] max-h-[400px]"
      ></div>

      {/* content */}
      <div className="container flex flex-col gap-5 py-5 md:py-10">
        {/* subpage title */}
        <p className="text-ayda-blue text-lg md:text-xl text-center uppercase font-medium">
          Our Team
        </p>

        {/* dynamic title and text and image */}
        <div className="flex flex-col lg:flex-row gap-6 items-center">
          {/* image */}
          <div className="lg:flex-[0.35] w-full max-w-[300px] lg:max-w-none aspect-square relative">
            <Image
              fill
              src="/images/ayda-ceo.png"
              alt="ayda-ceo"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              priority
              className="w-full h-full object-fill"
            />
          </div>

          {/* texts */}
          <div className="lg:flex-[0.65]">
            <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
              Ayda IVF Team Director & Embryology Lab. Manager CLINICAL
              EMBRYOLOGIST TANYEL FELEK
            </p>
            <div className="text-sm md:text-base text-ayda-gray-dark">
              Tanyel Felek was born in Cyprus in 1991. He completed his
              university education at Gazi University in Ankara and Johannes
              Gutenberg University in Germany. In May 2013, she started working
              as an Embryologist in the Embryology and Andrology Laboratory at
              Kinderwunsch Zentrum Wiesbaden, one of the largest and most
              advanced IVF centers in Germany. Our embryologist applied to the
              Clinical Embryology Master's program while working in Germany. In
              2016, he attended the Clinical Embryology Master's program at Karl
              Franzes University in Australia. He continued his career as a
              certified Clinical Embryology Specialist by receiving his master's
              degree from Prof. Dr. Thomas Ebner, Prof. Dr. Markus Montag and
              many other important professors who are known as the best in their
              fields in Europe. While he was continuing his work in Germany, he
              received an offer from Dr. Münür Şago to be responsible for the
              embryology and andrology laboratory in Northern Cyprus. Our
              embryology specialist Tanyel Felek decided to continue his
              profession in Cyprus and returned to his country. Tanyel Felek,
              who has been working as a laboratory manager in Cyprus for 6
              years, is closely involved with patients who want to receive
              treatment in Cyprus and prefer the Ayda IVF team. He works with
              all his heart and soul to help his patients become parents by
              using all his knowledge and experience. Tanyel Felek, who loves
              his job and is known for his great respect and love for his
              patients, became the founder of his own AYDA IVF (AYDA IVF) team
              in 2020, again upon the intense demand of his patients. Our
              successful embryologist, who has been participating in congresses,
              seminars, workshops and hospitals almost all over the world since
              2012, most recently organized a workshop on the important issues
              of his profession at the International Congress held in Mazatlan,
              Mexico in 2019 and provided training to embryology specialists
              there. In the same year, he gave training on the use of the
              embryology laboratory to PHD students working at Yale University,
              one of the most important universities in America. He also
              provides training and laboratory consultancy to embryology
              specialists in many centers and clinics, especially in the USA,
              Yale University, on embryo biopsy and techniques, which are among
              the important issues of his profession. Embryology Specialist
              Tanyel Felek's native language is Turkish, and he can also speak
              and write German and English.
            </div>
          </div>
        </div>

        {/* dynamic title and text and image */}
        <div className="flex flex-col lg:flex-row gap-6 items-center">
          {/* image */}
          <div className="lg:flex-[0.35] w-full max-w-[300px] lg:max-w-none aspect-square relative">
            <Image
              fill
              src="/images/team-member-1.jpg"
              alt="ayda-ceo"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              priority
              className="w-full h-full object-fill"
            />
          </div>

          {/* texts */}
          <div className="lg:flex-[0.65]">
            <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
              Ayda IVF Team Gynecology Specialist Op. Dr. MÜNÜR ŞAGO
            </p>
            <div className="text-sm md:text-base text-ayda-gray-dark">
              Born in Limassol, Cyprus in 1970, Dr. Münür Şago grew up in a
              loving family with her 2 siblings. After completing his primary,
              secondary and high school education in Cyprus, our doctor was
              accepted to Cerrahpaşa Faculty of Medicine in 1988. After
              graduating from Cerrahpaşa in 1994, our doctor completed his
              Obstetrics and Gynecology Specialization at Istanbul Şişli Etfal
              Hospital and during this period, he became interested in the
              fields of Hysteroscopy, Laparoscopy and In Vitro Fertilization and
              improved himself by taking various courses in these fields. After
              completing his specialization, our doctor was voluntarily assigned
              to Southeastern Anatolia, the most populous and fertile region of
              Türkiye, and worked there for 6 years. Being the only qualified
              doctor in his field during his time working in Southeastern
              Anatolia and having worked very hard for 6 years gave him
              incredible experience. Our doctor, who returned to the island in
              2004, became one of the most preferred Gynecology Specialists of
              the people of Cyprus with his sympathetic and well-intentioned
              character as well as being a successful and patient doctor in his
              job. Doctor Munur Shago, who became the head of the IVF center
              that he founded in 2011, has been helping many people who are
              planning to become a family through IVF treatment for 10 years.
              Our esteemed doctor is a true family man, having a 2-year-old son
              named Sarp and spending his free time cultivating in his garden
              with his family and going fishing with his friends. Doctor Münür
              Şago's native language is Turkish, and in addition to Turkish, he
              can also speak and write English as if it were his native
              language.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
