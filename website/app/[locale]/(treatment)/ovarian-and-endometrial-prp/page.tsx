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
          Ovarian and Endometrial PRP
        </p>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            What is PRP (Platelet rich plasma)?
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            It is the process of taking some of the person's own blood,
            separating the plasma in the blood in a laboratory environment and
            injecting it into the area to be treated in the person's body. PRP
            is a natural and new treatment method. It has become widely used in
            medicine because it is believed to be effective in areas such as
            orthopedic, plastic surgery and in vitro fertilization.
          </div>
        </div>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            In which areas is PRP used in IVF treatment?
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            While PRP is used for tissue and organ regeneration in different
            branches, this method has been used in recent years in areas such as
            in vitro fertilization treatment for infertility, ovarian
            rejuvenation, and elimination of uterine membrane problems. PRP is
            applied to the endometrium and ovaries of the female reproductive
            organs in in vitro fertilization treatment. Because it is a new
            treatment method and its benefits to the individual are still in the
            research phase, some IVF centers and doctors are hesitant about it.
          </div>
        </div>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            What are the benefits of endometrial PRP?
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            It is applied to thicken the uterine wall (endometrium) in people
            with thin uterine walls. The uterine wall varies from person to
            person. Sometimes naturally, sometimes due to reasons such as
            miscarriage, the uterine wall can be thinned by interventions made
            on the uterus and uterine wall. An abortion procedure that is not
            performed correctly is a good example of this. Before the embryo
            transfer, the uterus is expected to reach a certain thickness with
            the pill treatment in order for the embryos to be implanted in the
            expectant mother. The transfer procedure performed in women whose
            uterine walls have not reached a certain thickness will most likely
            result in the embryo not being implanted, meaning the mother not
            being able to get pregnant, or even if it implants, it may result in
            a miscarriage at any stage of the pregnancy. In our clinic, it is a
            method that we often recommend, especially to our patients with thin
            endometrium (uterus). With endometrial PRP, we have observed
            pregnancy in our patients (uterus has reached the correct thickness)
            and in 100% of our patients, they have reached the birth stage and
            have held their babies in their arms in a healthy manner.
            Endometrial PRP can be injected into the cavity or
            hysteroscopically, depending on the person's needs. Endometrial PRP
            has been the hope of many of our patients who have tried IVF
            treatment for years and whose treatment has resulted in negative
            results, and many of our patients have been able to become parents
            thanks to it. For this reason, endometrial PRP is supported and
            frequently applied in our Ayda IVF clinic. Endometrial PRP is
            usually performed during the endometrium thickening process with
            pills or 1-2 months before the transfer procedure. The cost of
            treatment starts from €550.
          </div>
        </div>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            What are the benefits of ovarian PRP?
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            In order to achieve success in IVF treatment, a high-quality embryo
            that is developing is needed. In order to obtain a high-quality
            embryo, the number and quality of the woman's eggs are very
            important. As a woman ages past 36, the number and quality of eggs
            gradually decrease. Ovarian PRP is used to help revitalize dormant
            follicles and/or improve the quality of existing eggs. It is a
            treatment method performed on the ovaries, especially in older
            women, as the quality and number of eggs gradually decrease, or in
            women with low AMH hormone levels or at risk of early menopause, in
            order to increase the number of existing follicles if possible and
            to increase the quality of existing eggs. Ovarian PRP is the
            injection of plasma and white cells separated from the person's own
            blood into the ovaries. This procedure is performed under general
            anesthesia and usually takes a maximum of 20 minutes. Before the
            ovarian PRP treatment, a growth hormone injection treatment is
            performed for 1-2 months, depending on the person's needs. After
            this treatment, the person is taken to the ovarian PRP process. The
            cost of the treatment is 1,500€. Egg collection treatment can be
            started 1-2 months after the person has had Ovarian PRP.
          </div>
        </div>

        {/* price details */}
        <div className="flex flex-col items-center">
          <p className="text-xs md:text-sm text-ayda-black font-medium uppercase">
            Ovarian and Endometrial PRP PROCESS FEE: 1,500€.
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
