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
          Embryo Donation
        </p>

        {/* dynamic title and text and disclaimer */}
        <div>
          <p className="text-ayda-black text-sm md:text-base text-center capitalize font-medium mb-2">
            It is now possible to freeze the age of your eggs with egg freezing.
          </p>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            What is egg freezing (egg storage)?
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            It is a known fact that egg quality and health decreases as women
            age. For women who do not currently plan to have children due to
            various reasons, in order not to risk having children with their own
            eggs in the future, it is the process of freezing and storing in an
            embryology laboratory the high-quality eggs taken from their ovaries
            after treatment on their ovaries when they are younger. Every woman
            is born with a certain number of eggs. Over the years, especially
            with monthly menstruation and with age, the number of eggs gradually
            decreases. When you reach your 40s, the number and quality of eggs
            seriously decreases. Most eggs are not healthy and it becomes
            difficult for a person to get pregnant either naturally or with in
            vitro fertilization treatment. For this reason, if you are still not
            thinking of having children when you reach your 30s, it is strongly
            recommended by experts that you freeze and store your eggs. In this
            way, even as you get older, you will be able to have children
            whenever you want since your young and high-quality eggs are frozen.
          </div>
        </div>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            For which women in particular is egg freezing important?
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            The AMH (Anti-Müllerian hormone) level starts to decrease and the
            number and quality of eggs decrease accordingly, Those who have
            career plans or are not currently considering having children for
            various reasons, Needing time to get married and start a family, For
            women who will undergo cancer treatments and have to start
            treatments such as chemotherapy that can seriously impair egg health
            and/or destroy egg formation, it is important to develop the sacs
            called follicles in the ovaries with needle treatments, collect them
            under general anesthesia and store them frozen in an embryology
            laboratory before the eggs lose their quality and while the eggs
            have the potential to give a healthy pregnancy. Information: For egg
            freezing, the woman must not be a virgin. It is not recommended for
            a virgin woman to undergo this procedure due to the risk of
            perforating the virgin membrane.
          </div>
        </div>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            How does egg freezing treatment proceed?
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            A woman who wants her eggs to be frozen and stored is called for an
            ultrasound examination on the 2nd or 3rd day of her menstrual period
            after the necessary blood tests are performed and guided by our in
            vitro fertilization team. If everything is fine during the
            examination, the pill and injection treatment that will cause the
            eggs to grow is started. During this treatment process, which lasts
            approximately 12 days, the person must come and have check-ups at
            certain intervals determined by our clinic. Approximately 35-36
            hours after the treatment process is completed, the person is
            usually taken to our clinic's operating room for the operation in
            the morning. The person is put to sleep under full anesthesia, which
            lasts about half an hour, and the eggs that are enlarged with the
            treatment are taken. The patient does not feel any pain with the
            full anesthesia given to them by our anesthesiologists. After the
            eggs are collected, they are processed and checked in our laboratory
            on the same day. The eggs that are suitable for freezing are frozen
            and stored in their places in freezing tanks.
          </div>
        </div>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            How are frozen eggs used when needed? How does this process work?
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            If there is a woman who wants to use her frozen eggs, she can apply
            to our Ayda IVF center with her partner. Necessary tests are
            requested from men and women. The sperm cells required to create a
            baby are taken from the male partner and put into processing. After
            the sperm cells are collected, the frozen and stored eggs are thawed
            by Ayda IVF team embryologists. Egg and sperm cells are combined and
            developed in the embryology laboratory to create embryos. In this
            process; approximately 12 days of pill treatment, which starts on
            the 2nd or 3rd day of the woman's menstrual period, is supported by
            injection treatment in the last days and at the end of approximately
            17 days, the embryos created are transferred to the woman's uterus.
            Among the developing technologies that science has provided us, egg
            freezing treatment is important as it attracts great attention all
            over the world. It is a known fact that egg freezing is a very
            common practice especially in Europe and even families give egg
            freezing therapy as a gift to their children on their birthdays.
            Whether it is through self-awareness or being made aware by others
            or a gynecologist, hundreds of women around the world freeze their
            eggs every day, increasing their chances of having children in the
            future. In this way, they can continue their lives with a more
            comfortable psychology. Information: Eggs can be stored for years
            after being frozen. When thawed, they are as viable as when frozen.
          </div>
        </div>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            How much does egg freezing cost? What is included in the fee?
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            The egg freezing procedure costs €2,500 . This transaction fee
            includes; All your conversations with us, The process of developing
            the ovaries, The process of collecting eggs from the ovaries, The
            cost includes separating eggs that are of a quality that can be
            frozen in a laboratory environment, freezing them, and storing them
            for 1 year.
          </div>
        </div>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            What is not included in the egg freezing fee?
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            Expenses for pills and injections required for the development of
            the ovaries. Fees for any required blood tests. Your flight, hotel
            and transportation expenses. Annual fee for the care of frozen and
            stored embryos (€600) .
          </div>
        </div>

        {/* price details */}
        <div className="flex flex-col items-center">
          <p className="text-xs md:text-sm text-ayda-black font-medium uppercase">
            Egg Freezing PROCESS FEE: €6,500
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
