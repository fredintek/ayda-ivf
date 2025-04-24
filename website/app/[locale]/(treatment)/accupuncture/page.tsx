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
          accupuncture
        </p>

        {/* dynamic title and text and image */}
        <div className="flex flex-col lg:flex-row gap-6 items-center">
          {/* image */}
          <div className="lg:flex-[0.35] w-full max-w-[300px] lg:max-w-none aspect-square relative">
            <Image
              fill
              src="/images/accupuncture.jpg"
              alt="ayda-ceo"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              priority
              className="w-full h-full object-fill"
            />
          </div>

          {/* texts */}
          <div className="lg:flex-[0.65]">
            <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
              What is acupuncture?
            </p>
            <div className="text-sm md:text-base text-ayda-gray-dark">
              Acupuncture is a Latin word; It is a medical practice consisting
              of the combination of the words acus (needle) and puncture
              (prick). Acupuncture, which has a history of approximately 4
              thousand years, is done by stimulating certain points of the body
              by inserting needles. The main purpose of acupuncture treatment is
              to ensure the healthy flow of the energy called Qi circulating in
              our body in the energy channels (meridians) and to ensure that our
              body functions properly and in balance as a whole.
            </div>
          </div>
        </div>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            What effect does acupuncture have on infertility and IVF treatment?
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            Studies on the effect of acupuncture on infertility date back to the
            1990s. In the first scientific studies conducted in 1999, results
            were obtained indicating that acupuncture application increased the
            chance of pregnancy in IVF (In Vitro Fertilization/In Vitro Baby
            Treatment) treatment . The main effects and benefits of acupuncture
            in infertility and IVF treatment can be listed as follows: It
            increases the blood flow to the uterus and ovaries . By reducing
            uterine movements, it helps the embryo to embed itself in the uterus
            . It reduces the release of stress hormones in the body and
            increases the release of relaxing hormones. This reduces the stress
            and anxiety levels in the expectant mother and has a positive effect
            on the treatment of the expectant mother. There are publications
            stating that the chance of pregnancy after in vitro fertilization
            treatment increases by up to 10% and the risk of miscarriage
            decreases by up to 6% . There are also publications showing that it
            can improve the egg quality of the expectant mother.
          </div>
        </div>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            Are there any side effects of acupuncture?
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            Acupuncture has no significant side effects. From time to time,
            temporary pain may be experienced during needle insertion, slight
            bleeding after the needle is removed, and bruising may occur at the
            point where the needle was removed. These are considered normal and
            will resolve on their own within a few days.
          </div>
        </div>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            How is acupuncture applied in in vitro fertilization treatment?
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            There are different clinical approaches to acupuncture applications
            in in vitro fertilization treatment. The experience of each center
            and acupuncturist can also change the application process. It is
            usually performed starting 1 month before the in vitro fertilization
            treatment, during ovulation induction (egg development period with
            medications), on the day of embryo transfer and immediately after
            embryo transfer . In some studies, it has been stated that it may be
            sufficient to perform the procedure on the day of embryo transfer,
            before transfer and after transfer (two sessions in total) . If a
            single session is preferred, it is recommended to do it on the day
            of embryo transfer, before the transfer. In practice, single-use
            sterile needles are used. The expectant mother does not need to make
            any preparations beforehand for acupuncture application .
            Acupuncture is applied to specific points on the head, hands, below
            the navel, below the knees and feet.
          </div>
        </div>

        {/* price details */}
        <div className="flex flex-col items-center">
          <p className="text-xs md:text-sm text-ayda-black font-medium uppercase">
            Acupuncture single session fee: 125 €
          </p>
          <p className="text-xs md:text-sm text-ayda-black font-medium uppercase">
            STORAGE OF REMAINING EMBRYO: €600 ANNUAL
          </p>
        </div>
      </div>
    </div>
  );
};

export default page;
