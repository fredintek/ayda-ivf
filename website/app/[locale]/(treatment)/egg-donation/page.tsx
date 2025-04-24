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
          Egg Donation
        </p>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            What is egg donation?
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            This is a method used in cases where the woman's own eggs are
            insufficient, of low quality or do not have any, and pregnancy is
            not possible by taking eggs from an egg donor. Our team selects an
            egg donor who is compatible with the woman's blood type and typical
            features, and the donor's process is carried out by following the
            protocols prepared by our team. The egg donor donates her eggs to
            our center for the recipient, embryos are created, and thus the
            woman who wants to get pregnant has the opportunity to get pregnant
            by transferring the embryos.
          </div>
        </div>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            In which situations do women prefer egg donation treatment?
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            Women who have entered menopause, Women whose egg reserves start to
            decrease as they get older, Women who have had pregnancy tests that
            were not positive or had miscarriages because they were not healthy
            embryos despite the embryos they created with their own eggs
            developing as they got older, Generally, as the age increases, the
            embryos formed with the patient's own eggs are found to be
            unhealthy/non-transferable according to the genetic test results. In
            women who cannot create appropriate embryos because their eggs are
            of low quality due to various genetic disorders, When the AMH value
            is lower than it should be and the FSH value is higher than it
            should be despite being young (Early menopause), Women who have
            undergone chemotherapy for reasons such as cancer, or who have had
            their ovaries removed or damaged,
          </div>
        </div>

        {/* dynamic title and text and disclaimer */}
        <div>
          <p className="text-ayda-black text-sm md:text-base text-center capitalize font-medium mb-2">
            Egg donation treatment is used to have children and start a family.
          </p>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            Why should one go for egg donation treatment instead of adoption?
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            It is the right of every woman who wants to be a mother to
            experience the feeling of pregnancy. Unfortunately, it is not in our
            hands that our egg reserves may decrease in function or completely
            lose their function due to various reasons. While life is stressful
            and cruel enough, science has opened its doors to us with the 'egg
            donation' treatment so that we can experience the feeling of being a
            mother better.
          </div>
        </div>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            There are four main and important features that distinguish egg
            donation from adoption:
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            1. By saying yes to egg donation treatment, you will have the chance
            to experience what it feels like to be pregnant, to give birth to
            your baby yourself, to feed it with your own milk, and to add
            something of yourself to your child. 2. Another reason why egg
            donation is preferred the most is that your egg donor is an
            anonymous donor with the characteristics you want and your own blood
            type. In this way, you will not face the situation of your baby
            being taken from you later, as in adoption. Every patient who comes
            to Ayda IVF has very different characteristics that they expect from
            an egg donor. Many of our patients want to receive eggs from a donor
            who is compatible with their religion and appearance. As Ayda IVF ,
            we have a very wide donor pool, we select anonymous donors with the
            characteristics that our patients desire and give them the right to
            choose, and we leave the donor profile selection to our patients. 3.
            At the same time, for women who will apply for egg donation
            treatment with their husbands/partners, we can use their husbands'
            sperm to create embryos. In this way, the genetic characteristics of
            at least one of the couples are transferred to the baby. 3. At the
            same time, for women who will apply for egg donation treatment with
            their husbands/partners, we can use their husbands' sperm to create
            embryos. In this way, the genetic characteristics of at least one of
            the couples are transferred to the baby. 4. Studies have shown that
            the way to minimize the risk of cancer that may come from female
            structures/organs such as uterine and breast cancer is to get
            pregnant at least once. For this reason, choosing egg donation is
            significantly important for our health.
          </div>
        </div>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            How does the egg donation process work in IVF?
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            One of the primary concerns of patients applying for IVF is whether
            they will be able to get pregnant. Our patients should know before
            starting treatment that we want them to be successful as much as
            they want to hold their babies in their arms, and we work hard for
            this. Although the egg donation process is presented as very simple,
            it is a detailed process and requires dedication and work.
          </div>
        </div>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            Egg donation process in 6 steps;
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            First of all, our patients who want to apply for egg donation should
            contact us by phone or e-mail. Afterwards, we contact our patients
            and learn about their previous processes for having children and
            their expectations from us. Then, we draw up a
            treatment-recommendation plan for them and send them the blood tests
            and other necessary tests and documents we requested. After we
            receive the requested tests and documents , we invite the spouses of
            the families who want to have the procedure with fresh eggs to our
            clinic for a day to donate sperm. After the sperm cells are
            collected and stored in our center and the spouses' consent
            statements are received, we start the process of finding a suitable
            egg donor and then create the embryos for the family. This process
            takes approximately 20 days to 2 months. This date varies depending
            on the match of the suitable donor and the donor's menstrual period.
            After ensuring that the embryos are of good quality, we start the
            treatment for the transfer process for our prospective mother.
          </div>
        </div>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            So why do we need to donate sperm in advance? Can't we have the
            entire treatment at the same time?
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            Starting the treatment of the expectant mother and the donor at the
            same time is both difficult and risky in terms of arrangement. It is
            almost impossible to start the patient's treatment with the most
            suitable/selected donor number for the family or to match it with
            the patient's leave period. In addition, since the embryos will be
            created just before the transfer to the mother in this simultaneous
            procedure; in cases where the embryos fail to form, do not turn out
            to be the desired gender or are of insufficient quality, there is a
            risk that the transfer process to the mother will be
            cancelled/postponed since the expectant mother also starts the
            treatment at the same time . By providing a sperm sample in advance,
            the right donor with the desired characteristics can be selected and
            the chances of success can be maximized by ensuring that the embryos
            develop in a quality manner.
          </div>
        </div>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            What is included in the egg donation process fee?
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            All your conversations with us, Evaluation and preservation of the
            sperm to be processed, All treatment costs of your egg donor
            (medications, examinations, genetic and blood tests, etc.), The
            process of collecting eggs, The process of creating and developing
            embryos in the embryology laboratory, The embryos to be transferred
            should be frozen and stored until the transfer day. The process of
            thawing the embryos before the transfer process, The process of
            preparing the expectant mother for transfer/medication and injection
            treatment process, The process of transferring embryos to the
            prospective mother.
          </div>
        </div>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            What is not included in the egg donation fee?
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            The pills and injections that the expectant mother should use during
            the preparation for the transfer and for approximately 2 months
            after the transfer, Storing excess embryos after transfer.
          </div>
        </div>

        {/* price details */}
        <div className="flex flex-col items-center">
          <p className="text-xs md:text-sm text-ayda-black font-medium uppercase">
            EGG DONATION PROCESS FEE: €5,500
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
