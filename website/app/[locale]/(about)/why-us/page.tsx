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
          Why Us
        </p>

        {/* dynamic title and text and disclaimer */}
        <div>
          <p className="text-ayda-black text-sm md:text-base text-center capitalize font-medium mb-2">
            In order to better explain why we are, we had an informative and
            enjoyable interview with our Ayda IVF Manager Tanyel FELEK. Be sure
            to take a look at our interview where you will find answers to many
            of the questions you are looking for.
          </p>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            Could you tell us a little about yourself?
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            Of course. My name is Tanyel Felek. I am the founder of Ayda IVF and
            also the Embryology and Andrology specialist of the clinic. I
            started my university education in 2009 at Gazi University in Ankara
            and after passing the exam to study abroad for the last year of my
            university, I received an offer to study at Johannes Gutenberg
            University in Mainz, Germany. While I was studying in Germany, I
            started working on protein presence in snails as an assistant in the
            genetics department in the zoology genetics laboratory. I presented
            this study as my graduation thesis and, right after completing my
            education at Johannes Gutenberg University, I received a job offer
            from Kinderwunsch Zentrum Wiesbaden, one of the largest IVF centers
            in Germany, and started working in the clinic's embryology and
            andrology laboratory in 2012. In early 2017, thanks to my advanced
            German language skills and my success in my profession, I was
            accepted to Karl Franzens University in Austria, the best Clinical
            Embryology graduate school in Europe. During this period, I was both
            studying and working. At the end of 2017, I accepted the job offer
            of Dr. Munur Shago, the manager of the Gynolife IVF center in
            Northern Cyprus and the most renowned gynecologist in Cyprus, and
            moved to Northern Cyprus and started working as the laboratory
            manager of the clinic. I have been entering a busy tempo by
            continuing both my job and my specialization for 2 years. During
            this period, I am working on a large thesis by getting permission
            from our IVF patients and examining the effect of the quality of the
            so-called Polarbody in the eggs of our patients on embryo
            development and pregnancy. I completed my thesis in 2019 and had the
            opportunity to present it to my professors at the European Society
            of Human Reproduction and Embryology (ESHRE), the world's largest
            IVF congress, held in Vienna, Austria, and I gained the appreciation
            and respect of my professors with my devoted work. Thus, I am
            receiving my IVF embryology Specialization by graduating from the
            Clinical Embryology Master's Department at Johannes Gutenberg
            University in Austria. During my master's degree; I have the
            opportunity to receive training from many valuable and important
            professors, especially Thomas Ebner and Markus Montag, who wrote the
            IVF book, have hundreds of publications and studies, and are the two
            most popular names in embryology in Europe. In early 2019, together
            with Dr. Münür Şago, we moved to Elite Hospital and started working
            by establishing our team here in order to provide our patients with
            a higher quality service environment, as it has the most extensive
            equipment among the private hospitals in Northern Cyprus. I consider
            myself very lucky to have had all these opportunities throughout my
            career. Thanks to the high education, knowledge and my structure
            that always aims for the better, I can now provide benefits to each
            of my patients and I feel very happy to be able to do this. I came
            to Cyprus in 2017 and for about 5 years, we have been working
            together with Dr. Munur Shago, with her taking responsibility for
            the gynecology department and me taking responsibility for the
            embryology department, and we have been working together to make the
            biggest dream of many partners come true.
          </div>
        </div>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            You are known for having a strong team in your IVF team. Apart from
            you, which other experts do you work with at Ayda IVF?
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            Yes, my team and the specialists in our clinic are really
            successful. IVF is a team effort. In order for pregnancy to occur,
            all employees need to have the right information. I am very lucky in
            this respect. In our clinic, in addition to me, the following people
            work in the Embryology and Andrology Laboratory: 1 Our Embryology
            Specialist 1 Our Andrologist Working in the gynecology unit: Our 4
            Doctors 1 Associate Professor (also an IVF gynecologist) 1 Our
            Gynecology Doctor (also an IVF gynecologist) Our 2 Gynecology and
            Obstetrics Specialists and we have 1 Genetic Expert. Thus, we can
            say that we have the largest and most knowledgeable IVF staff in
            TRNC. At the same time, our nurses who follow up our patients are
            very talented and experienced. For years, we aimed for the best for
            our patients and worked hard to have the right staff. Now, I am very
            happy to see that this is real.
          </div>
        </div>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            So how do you manage the process within yourself before and after
            the patient comes to the clinic?
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            I usually have meetings with my gynecologist friend, who follows up
            on my patients, every day at the same time or at our common times
            during the day. In order to ensure that the patient receives a
            successful treatment, Embryology-Andrology and Gynecology should
            work together. In this way, you evaluate the patient's problem as
            experts in the procedures before and after they come to you and
            accordingly draw the right path for your patient. Thus, we can say
            that we carry out personalized treatments for our patients with
            great care and without missing any details.
          </div>
        </div>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            Why did you decide to work under the hospital? Why ELITE Hospital?
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            I am very happy and proud to work at ELITE Hospital. The hospital is
            new and spotlessly clean. They follow the hygiene rules very well.
            When you enter the hospital door and see the colorful flowers and
            plants, you are filled with happiness. Everything my patients need,
            both psychologically and technologically, is here, everything is
            thought out to the smallest detail. We mostly request blood tests
            from my patients according to their needs. There is a biochemistry
            laboratory right on the ground floor of the hospital where they can
            easily perform any blood test we want. Our patients do not have to
            panic and search for a laboratory. Every test I request is sent to
            my email address within 1-2 hours. Since I work in the kitchen area
            of ​​IVF, it is very important that the equipment here is new and
            clean. All of these increase the quality of your workmanship, the
            quality of your embryos and therefore your success rate. All of the
            latest technological equipment we buy works perfectly and this does
            justice to the work you do. I am especially fond of the latest
            equipment we bought for the laboratory, the Vitrolife brand
            Embryoscope Plus incubator. The device is completely advanced
            technology. In this way, people feel that they are working
            head-to-head with science. We have especially felt the positive
            effects of working in a hospital during the Covid-19 period. With
            the joint decision of the TRNC Ministry of Health; considering the
            safety of each of our patients, their embryos and us, we do not
            process our patients without a maximum of 48-hour Covid-19 PCR test.
            We are one of the rare hospitals in the TRNC that performs the
            Covid-19 PCR test and gives the result within a maximum of 3 hours.
            Thus, we do not allow any of our patients to experience the stress
            of where to perform the Covid-19 PCR test and how to do it. We do
            not cause stress to our patients and thus, the embryos of each of
            our patients are preserved in clean and healthy environments. Our
            patients can obtain IVF medications from our hospital, and they can
            also obtain any medication they want from our pharmacy right next to
            us. Again, we do not compromise on the comfort of our patients.
            There is even a play area made of tatami microbial mats where
            families with children can spend time! Thanks to all these features
            and more, people feel comfortable and safe. It is very important to
            me that they feel comfortable. In this way, we can do our job much
            more peacefully and quickly. It is important that things work this
            way, our margin of error is reduced to zero and we achieve mutual
            success.
          </div>
        </div>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            Technologically, what kind of technologies do you have that other
            centers in the TRNC do not have, or what kind of technologies do you
            have that other centers do not have?
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            Nowadays, every clinic has many technologies to benefit their
            patients and market themselves better. Many clinics have articles on
            their websites saying that they are the only ones with the latest
            technology systems, this is not true. The Embryoscope plus system is
            currently number 1 in the world and is among the top choices of
            embryology specialists. Many centers are marketing their system by
            writing that they are the only ones with this system, which I do not
            find right. We are one of the 3-4 teams in the TRNC that have this
            system. Therefore, I cannot say that we have something that others
            do not have, because I do not know the other centers well. The issue
            is not what you have, what is important is knowing how to use
            existing technological devices and systems correctly, having them
            maintained regularly and getting the right efficiency from them.
            Knowledge is the most important thing. Without knowledge, you don't
            actually have anything.
          </div>
        </div>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            Why should patients choose Ayda IVF?
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            In IVF, it is not just about being successful, talking about being
            the most successful, having the highest pregnancy rate, or using the
            latest technology. Beyond that, the most important thing is the path
            you follow to achieve success. Working ethically and honestly is
            very important. You need to be honest and patient with the patient.
            We work with the awareness that patients come to us for medical and
            scientific help and we help them to the extent that science allows.
            We do not deceive people with fairy tales. After all, first of all,
            we treat a disease that we call infertility and we apply the
            necessary method and technology to the person, and of course,
            success is inevitable in the end. We offer our patients what is
            necessary, neither more nor less. We apply what is necessary and we
            have to do this in order to be successful. Otherwise, it is
            difficult to achieve success and what both parties want is to
            achieve success. Sometimes our patients come and we need to ask them
            for some triggers. Sometimes the patient enters into dialogue with
            other centers and compares clinics. Some people may prefer places
            that ask the least from them and simplify the subject. While they
            think of low-cost and easy treatment, they suddenly see that after
            2-3 unsuccessful attempts, they are in financial and emotional
            trouble (not to mention the wasted drug doses they take) and are
            calling us. I get very upset when I come across such situations. I
            liken this to Nasreddin Hoca's joke about stealing yeast from the
            lake. What if it works :)
          </div>
        </div>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            What other benefits can you provide to your patients as the Ayda IVF
            team?
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            As Ayda IVF team, we have clean and luxurious vehicles that
            transport our patients at affordable prices. We can pick up our
            patients from the airport and bring them to their hotels or clinics
            with our vehicles, and if our patients want to stay at affordable
            prices, we can reserve a place in our own lodgings.
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
