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
          Sperm Donation
        </p>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            What is sperm donation?
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            This is the procedure applied when the person who wants to be a
            father has insufficient or no sperm. Since pregnancy is not possible
            with the person's own sperm, a sperm donor who is compatible with
            the blood type and characteristics of the person who wants to be a
            father is selected and after the person who wants to be a father
            applies to our center and receives approval , the donor's sperm
            cells are used in the treatment. Embryos are created by combining
            suitable and mature egg cells with sperm cells in Ayda IVF
            laboratory. The embryos that are formed are of high quality, meaning
            those with a high pregnancy rate, are transferred to the prospective
            mother.
          </div>
        </div>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            Who can apply for sperm donation treatment?
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            Those who do not have sperm or sperm cells in their reproductive
            organs due to various reasons, Those who have undergone chemotherapy
            for reasons such as cancer, etc., or have had their gonads removed
            or damaged, In the presence of sperm cells in the reproductive
            organs, but not having the strength to fertilize the egg or to
            develop a healthy and high-quality embryo, In people who enter
            anthropause, Women who apply to our clinic as single mothers and
            want to become parents.
          </div>
        </div>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            Sperm donation process in 8 steps;
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            First of all, our patients who are considering sperm donation
            treatment should contact us. Afterwards, we communicate with our
            patients by phone or e-mail and listen to their previous experiences
            of having a child. Then, we draw up a treatment-recommendation plan
            for them and send them the documents and blood tests we requested
            and other necessary tests. Once we receive the tests and documents
            we requested, we start the necessary treatment process for our
            patient and clarify the month the person would like to come. The
            month they want to come: In women, we start the maturation process
            of the follicles (eggs) in the ovaries by starting daily pill and/or
            injection treatment on the 2nd or 3rd day of the menstrual period of
            that month. The egg maturation process is different for each woman
            and takes approximately 12 days. After the egg maturation process,
            the expectant mother goes through an operation under anesthesia that
            lasts approximately 30 minutes, her eggs are collected and the
            fertilization stage with sperm cells is reached on the same day.
            Fertilized eggs are usually developed by experts in the embryology
            laboratory for 5 days, and at the end of 5 days, quality embryos are
            selected and transferred to the mother's uterus. We can learn the
            pregnancy result of our patient by having a pregnancy test called
            Bhcg in the blood 12 days after the transfer procedure.
          </div>
        </div>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            Approximately how many days do I need to stay in Cyprus for the
            sperm donation process?
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            The sperm donation process consists of 3 stages; The first stage of
            the treatment is the maturation process of the mother's eggs
            developed with needle treatment. (This treatment starts on the 2nd
            or 3rd day of the woman's menstrual period.) The egg maturation
            process is different for each woman and lasts approximately 12 days.
            The time from egg collection day to embryo development. If the
            embryos are to be transferred on the 3rd day, it takes 4 days, if
            the embryos are to be transferred on the 5th day of development, it
            takes 6 days. Embryo transfer. Embryo transfer is performed on the
            3rd or 5th day of egg development and if possible, the family is
            asked to spend the transfer night in Cyprus. In short, the treatment
            process lasts between 17 and 21 days in total, and the duration of
            the mother's stay in Cyprus varies depending on the maturation
            process of the eggs developed with the needle treatment and the day
            the embryos will be transferred. For our patients who will come from
            abroad and cannot stay in TRNC for approximately 17-21 days: After
            the examinations requested by the gynecologist in the place where
            the woman lives are performed on the 2nd or 3rd day of her menstrual
            period, the development process of the Trigger follicles is
            monitored. For our patients who receive remote treatment, the woman
            must be in Cyprus on the 9th day of the treatment at maximum. Our
            patients who will receive treatment in this way must explain the
            situation to their obstetrician and obtain permission before
            starting the treatment, and their obstetrician must be in contact
            with us. In this way, your stay in Cyprus is reduced by a maximum of
            9 days with the treatment method carried out by remote monitoring.
          </div>
        </div>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            Which banks provide sperm for sperm donation?
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            We bring sperm cells from Denmark, which has the largest and most
            diverse sperm banks in Europe . Our center works mostly with the
            European Sperm Bank and the Cryos Sperm Bank. All sperm cells
            brought are certified and have all the blood tests requested from us
            by the TRNC Ministry of Health. Before starting your treatment, you
            can choose your sperm profile, see the donor's childhood photo if
            available, and examine the donor's detailed profile.
          </div>
        </div>

        {/* price details */}
        <div className="flex flex-col items-center">
          <p className="text-xs md:text-sm text-ayda-black font-medium uppercase">
            SPERM DONATION PROCESS FEE: €5,500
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
