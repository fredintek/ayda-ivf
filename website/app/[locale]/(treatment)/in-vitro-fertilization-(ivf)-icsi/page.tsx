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
          In Vitro Fertilization (IVF) - ICSI
        </p>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            What is the in vitro fertilization treatment process? (IVF-ICSI)
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            It is an important treatment method used when a couple diagnosed
            with infertility by gynecology or andrology doctors fails with
            natural methods or other reproductive methods in infertility
            treatment. In vitro fertilization (IVF), or in vitro fertilization
            (IVF) as it is scientifically known, is the process of fertilizing
            and developing each egg in the woman by each sperm outside the body
            in an embryology laboratory and transferring the developing embryos
            to the mother's uterus.
          </div>
        </div>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            Who can receive in vitro fertilization treatment?
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            In women; In women with low egg reserve (AMH value) and quality, In
            older women, Women with PCO (Polycystic ovary syndrome) whose bodies
            produce more eggs than necessary and of low quality, Women whose
            tubes are tied, blocked, or have been removed due to reasons such as
            infection or ectopic pregnancy, In women with vaginismus, In women
            who have had surgery due to ovarian cysts or cancer, In women with
            endometriosis, In cases where the relationship between the tubes and
            ovaries is disrupted due to adhesion in the female reproductive
            organs. In men; In men who have problems with ejaculation, In men
            whose semen analysis falls outside the normozoospermia (normal sperm
            values) determined by the World Health Organization (WHO), In men
            with no sperm or very few sperm in semen analysis, In men who do not
            have motile sperm, In men who have had chemotherapy and radiotherapy
            due to a tumor in the male reproductive organs and then had to
            undergo surgery, In men who have a disorder in sperm production due
            to mumps or other viral fevers they had when they were young, In men
            whose sperm ducts are blocked or whose sperm ducts are not developed
            congenitally, In cases where sperm cannot reach the ejaculate after
            the testicles are tied or after surgery performed incorrectly on the
            testicles. Generally; In couples who cannot achieve pregnancy with
            other treatment methods, In cases of unexplained (usually
            psychological) infertility, In couples with genetic problems, In
            couples with immunological (immune system related) problems.
          </div>
        </div>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            When should I apply for in vitro fertilization treatment?
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            Since the couple's failure to become pregnant after having regular
            unprotected intercourse for 1 year or the pregnancy ending in
            miscarriage may cause infertility, the woman should see a
            gynecologist and the man should see an andrologist for an
            examination at the end of 1 year. In cases where examinations and
            other reproductive methods are unsuccessful, in vitro fertilization
            treatment should be resorted to.
          </div>
        </div>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            IVF process in 10 steps
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            First of all, our patients who are considering IVF treatment need to
            contact us and if they live in Cyprus, they need to make an
            appointment and have a preliminary meeting at our clinic. If our
            patients do not live in Cyprus, we need to contact us by phone or
            e-mail and have the preliminary meeting process in the form of a
            phone or e-mail conference. Afterwards, we conduct a preliminary
            interview with our patients, listen to them, ask them questions and
            request some necessary tests in order to understand what the problem
            is and how we can help them. Then, we start our IVF journey by
            drawing up a treatment (recommendation) plan for them. After our
            patient complies with the treatment plan and certain necessary
            values ​​in the body are corrected (pre-treatment), we clarify the
            month in which our patient wants to have the treatment. On the 2nd
            or 3rd day of a woman's period, we come for a gynecological
            examination and check her blood test. If all her values ​​are
            normal, we start the process of maturing the follicles (eggs) in her
            ovaries by starting needle treatment. (The egg maturation process is
            different for each woman and takes about 12 days.) 35 hours after
            the egg maturation process is completed, the expectant mother
            undergoes an operation under anesthesia that lasts approximately 30
            minutes and her eggs are collected. On the day of egg collection,
            the prospective father also places the sperm cells into the
            fertilization container in the sterile room. On the same day, sperm
            cells and eggs are combined to proceed to the fertilization stage.
            Fertilized eggs are usually developed by experts in the embryology
            laboratory for 5 days, and at the end of the 5 days, quality embryos
            are selected and transferred to the mother's uterus (fresh embryo
            transfer) . 12 days after the transfer procedure , our patient gives
            blood to the laboratory and has a pregnancy test called Bhcg done
            and learns whether she is pregnant or not.
          </div>
        </div>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            As Ayda IVF Team, which technique do we use to combine eggs and
            sperm?
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            Combining eggs and sperm in a laboratory environment can be done in
            two ways: IVF Method: After the eggs are collected, the required
            amount of sperm is added to the fertilization container where the
            eggs are placed in our embryology laboratory and the sperm is
            naturally fertilized. This method can only be applied to individuals
            who have sufficient sperm and egg count and quality. It is the
            oldest method used in in vitro fertilization and is now less
            preferred in many countries. ICSI Method: After the eggs are
            collected and separated from the outer cumulus membrane and the
            sperm are cleaned and separated from the ejaculate, the high-quality
            eggs and sperm are combined with the help of a machine. One
            high-quality sperm is selected for each mature egg. Motile sperm are
            immobilized with microneedle tips. Each suitable sperm is carried
            with the help of a needle and left inside the cytoplasm of each
            existing mature egg (Microinjection). In our clinic, the most
            preferred method is ICSI, or microinjection . Benefits of
            microinjection: One of the reasons why the microinjection method is
            preferred is that the patient's eggs can be separated from the
            cumulus membrane by embryologists before they enter the
            fertilization stage, and the mature eggs can be determined and
            processed. In this way, healthier results are obtained in the
            fertilization process and the patient's egg quality and degree are
            known. Since the sperm is deposited directly into the egg membrane
            with the help of micro needles, there is no risk of the sperm not
            penetrating the egg. Thus, the probability of fertilization of the
            egg and sperm is higher . With the help of microinjection, the
            highest quality sperm can be selected by magnifying it 40 times
            under a microscope and transferred to the egg. Thus, it makes a
            great contribution to the patient's embryo development and quality.
          </div>
        </div>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            In which cases can't a transfer be made in the month of egg
            collection?
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            It is not possible to plan the transfer in the same month,
            especially in PCO patients with high egg reserve, as the body needs
            to rest and return to normal after the egg collection procedure.
            Likewise, it is healthier for women with high hormone levels to
            start the transfer treatment with the next menstrual period after
            the body has rested for at least 2 weeks, both to increase the
            chance of success and to ensure that the patient has a more
            comfortable pregnancy. Since IVF also increases the chance of
            success in a month, we usually prefer to transfer the embryos to the
            mother's uterus in the month when the person's body is ready for the
            transfer process after the egg collection month. We call this type
            of transfer process frozen embryo transfer .
          </div>
        </div>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            How many weeks pregnant will you be on the day of the transfer?
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            Our patients who transfer blastocysts on the 5th day of embryo
            development are considered to be 2 weeks and 5 days pregnant as of
            the transfer day. Our patients who transfer embryos on the 3rd day
            of embryo development are considered to be 2 weeks and 3 days
            pregnant as of the transfer day.
          </div>
        </div>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            How long should the expectant mother continue using injections and
            pills after the transfer?
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            During the transfer phase, the expectant mother's uterus needs to be
            prepared correctly so that the baby can hold on. Certain pills and
            injections are needed for this. These pills and injections; If fresh
            embryo transfer is to be made, treatment starts on the day the eggs
            are collected, embryo transfer is made 3 or 5 days later, and then
            injections and pills are generally used for 8 weeks, depending on
            the doctor's decision. In patients who will undergo frozen embryo
            transfer , a pill treatment lasting approximately 12 days is started
            on the 2nd or 3rd day of the menstrual period of the month in which
            the transfer will be made. Afterwards, needle treatment is added for
            5 days and the embryos are transferred on the 6th day (approximately
            17 days in total). After the embryo transfer, the use of needles and
            pills usually continues for 8 weeks, depending on the doctor's
            decision. The purpose of the pill and needle treatment is to give
            the woman the hormones she needs and to minimize the risk of
            miscarriage.
          </div>
        </div>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            What is included in the IVF procedure fee?
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            All your conversations with us, Evaluation, preservation and
            preparation of the sperm to be processed, The process of collecting
            eggs under anesthesia, The process of creating and developing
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
            What is not included in the IVF procedure fee?
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            All the injections and medicines that the expectant mother will use
            during her period, Blood tests requested from prospective parents,
            Storing excess embryos after transfer.
          </div>
        </div>

        {/* price details */}
        <div className="flex flex-col items-center">
          <p className="text-xs md:text-sm text-ayda-black font-medium uppercase">
            IVF TREATMENT PROCEDURE FEE: €3,500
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
