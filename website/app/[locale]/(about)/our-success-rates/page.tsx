import React from "react";

type Props = {};

const tableData1 = {
  headers: [
    "Age of Lady",
    "IVF",
    "Sperm Donation",
    "Egg Donation",
    "Embryo Donation",
  ],
  rows: [
    {
      "Age of Lady": "20-29",
      IVF: "76%",
      "Sperm Donation": "82%",
      "Egg Donation": "85%",
      "Embryo Donation": "86%",
    },
    {
      "Age of Lady": "30-35",
      IVF: "73%",
      "Sperm Donation": "77%",
      "Egg Donation": "85%",
      "Embryo Donation": "86%",
    },
    {
      "Age of Lady": "36-39",
      IVF: "60%",
      "Sperm Donation": "69%",
      "Egg Donation": "84%",
      "Embryo Donation": "85%",
    },
    {
      "Age of Lady": "40+",
      IVF: "20%",
      "Sperm Donation": "24%",
      "Egg Donation": "82%",
      "Embryo Donation": "82%",
    },
  ] as Array<Record<string, string>>,
};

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
          Our Success Rates
        </p>

        {/* dynamic title and text and table-data */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            The success rates achieved with IVF 2020 JANUARY-DECEMBER IVF IVF
            and donation procedures are listed below.
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            It should be known that the success rate is closely related to the
            woman's age, egg quality, fertility and the man's sperm quality .
          </div>

          {/* table-data */}
          <div className="overflow-x-auto mt-3">
            <table className="min-w-full border border-gray-300 text-xs md:text-sm">
              <thead>
                <tr className="bg-gray-100">
                  {tableData1.headers.map((header, index) => (
                    <th
                      key={index}
                      className="text-left p-3 border-b border-gray-300 font-semibold"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tableData1.rows.map((row, rowIndex) => (
                  <tr
                    key={rowIndex}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    {tableData1.headers.map((header, headeridx) => (
                      <td
                        key={headeridx}
                        className="p-3 border-b border-gray-300"
                      >
                        {row[header]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            So why does the age of a woman have such an impact?
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            As the woman gets older, the number of eggs with chromosomal
            abnormalities increases, meaning the number of embryos that can lead
            to the formation of a healthy baby decreases. In addition, the
            mitochondria, which give energy to the egg and enable the egg cell
            to divide and multiply and 'create a baby', also age. Since the
            energy required for embryo formation is weakened, embryos cannot
            develop and grow at the right pace. In such a case, many embryos
            cannot complete their development and cannot develop into babies.
            Another effect of age is that egg reserves decrease as we age . In
            other words, the body produces fewer eggs each month and enters the
            phase called menopause (not ovulating) .
          </div>
        </div>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            However, just because a woman stops ovulating (menopause) does not
            mean that she cannot get pregnant.
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            As you age and go through menopause, your chances of getting
            pregnant with your own eggs are reduced to almost zero. However,
            your endometrium, or the 'womb' where your baby will grow, is still
            functional. Every woman with a functional and healthy endometrium
            can get pregnant with the 'egg donation' method. With this method,
            eggs are collected from a donor who is exactly like you and is
            selected according to your blood type. With the collected egg cells,
            you can easily get pregnant and carry your baby in your arms in a
            healthy way. In the successful outcome of IVF treatment, the quality
            of the sperm in the man is as important as the age and egg factor of
            the woman. Although low sperm count is not a factor that seriously
            affects having a child with IVF, intense morphological disorders in
            the sperm of the person and especially immobile, lifeless and
            seriously morphologically disordered sperm taken from the testicular
            canals with surgical methods significantly prevent having a child.
            If the problems related to morphology in the man are a treatable
            disorder, he must definitely undergo a preliminary treatment
            beforehand . Apart from this, it is possible to get pregnant with a
            'sperm donation' treatment that is exactly like you and is selected
            according to your blood type, in individuals whose bodies do not
            produce any sperm or whose sperm is weak . Sperm donation treatment
            has a serious effect on the success rate.
          </div>
        </div>

        {/* dynamic title and text */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            Besides all this;
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            Having your embryos genetically checked (PGD), Embryoscope plus,
            Microchip etc. techniques compatible with the person's treatment are
            methods that have a great effect on increasing the success rate. You
            can consult our coordinators about what you can do to increase your
            chances of success and get detailed information about each method.
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
