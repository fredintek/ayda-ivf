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
          Trip
        </p>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            About Cyprus Island
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            There are two different countries on the island of Cyprus and they
            are governed by two different states. There is a border crossing
            between the countries on the island of Cyprus, which is divided into
            North and South. The north of Cyprus is a Turkish country and its
            currency is the Turkish Lira . The south of Cyprus is a European
            country and its currency is the Euro .
          </div>
        </div>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            Northern Cyprus
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            Cyprus is an island located in the Mediterranean Sea, bordering
            Syria, Lebanon, Israel, Egypt, Greece and Türkiye. TRNC is located
            in the northern part of the island of Cyprus and our in vitro
            fertilization hospital is located in Nicosia, the capital of
            Northern Cyprus (TRNC). The climate of Cyprus is typically
            Mediterranean. It has a long summer season, from April to
            approximately October. During this period, the temperature is
            usually around 22-38 degrees Celsius. There is a winter season, from
            November to the end of May. In winter, the temperature is usually
            around 10-18 degrees Celsius.
          </div>
        </div>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            We thought of every detail for you!
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            We have tried to think of every detail to ensure that you receive
            treatment in a stress-free environment when you come for your IVF
            treatment. Since we believe that a stress-free environment will have
            a positive impact on your IVF treatment, we have agreements with
            hotels and houses for every budget where you can stay. In this way,
            you will not have to worry about where you will stay when you come
            for treatment. We also provide transportation at affordable prices
            for you to be picked up from the airport and brought to your hotel
            and from your accommodation to our clinic. We hope to provide you
            with a stress-free, peaceful and comfortable stay throughout your
            treatment.
          </div>
        </div>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            Arriving in Northern Cyprus by air
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            There are 2 ways to arrive in Northern Cyprus by air: 1. You can fly
            to Ercan Airport , located in Nicosia, the capital of Northern
            Cyprus. Ercan Airport is the only active airport in Northern Cyprus.
            Our hospital is approximately 20 minutes away from Ercan Airport by
            taxi. The airlines with the most active flights to Ercan Airport
            from all over the world are 'Turkish Airlines' and 'Pegasus
            Airlines'. There is no visa requirement for Turkish and European
            citizens on flights with Ercan Airlines. You can easily enter
            Northern Cyprus with your ID or Passport. Arrival at Ercan Airport
            is only possible with a transit flight connecting to Türkiye
            (usually Istanbul). 2. You can also travel to Northern Cyprus by
            arriving at one of the airports located in the South of Cyprus
            (Greek Cypriot Administration of Southern Cyprus). In order to
            travel to Southern Cyprus, you must be a citizen of the European
            Union. Airports located in the South of Cyprus; Larnaca Airport It
            is located in Larnaca, Southern Cyprus. It is approximately 1 hour
            away from our clinic by taxi. Paphos Airport It is located in
            Paphos, Southern Cyprus. It is approximately 2 hours away from our
            clinic by taxi. Coming to Northern Cyprus by sea You can also reach
            Cyprus from Türkiye by ferry. There are ferry services to Northern
            Cyprus from Mersin, Taşucu or Alanya Ports. Please note that you
            need to be at the port two hours before the ferry departure time and
            that you should reserve tickets in advance in case they run out.
            Turkish citizens do not need a visa or passport to travel to
            Northern Cyprus. You can stay in Cyprus for a maximum of 3 months
            with your ID card. Don't forget to enable your mobile phone line for
            international use in Cyprus, depending on the operator you use! You
            can obtain detailed information about transportation and
            accommodation from our coordinator who will be responsible for your
            needs. Hope to see you soon...
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
