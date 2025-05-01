import React from "react";

type Props = {};

const tableData1 = {
  headers: ["Treatment Type", "Price"],
  rows: [
    { "Treatment Type": "IVF", Price: "1200 Euros" },
    { "Treatment Type": "IUI", Price: "800 Euros" },
    { "Treatment Type": "Egg Freezing", Price: "1500 Euros" },
    { "Treatment Type": "Embryo Freezing", Price: "1700 Euros" },
    { "Treatment Type": "ICSI", Price: "2000 Euros" },
    { "Treatment Type": "PGT-A", Price: "900 Euros" },
    { "Treatment Type": "Donor Egg", Price: "3000 Euros" },
    { "Treatment Type": "Surrogacy", Price: "10000 Euros" },
    { "Treatment Type": "Consultation", Price: "100 Euros" },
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
          Our Prices
        </p>

        {/* dynamic title and text and table-data */}
        <div>
          <p className="text-sm md:text-base text-ayda-pink-light capitalize text-center font-medium mb-2">
            IVF Prices
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            Below are the prices of our most commonly used treatment methods.
            Our price list is shared to give you an idea of ​​the cost of your
            treatment. You can contact our Ayda IVF team to learn which type of
            treatment you need and if there are any additional methods you can
            have to increase your chances of success.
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
                    {tableData1.headers.map((header, colIndex) => (
                      <td
                        key={colIndex}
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
            Important Details You Should Know About Our Operations
          </p>
          <div className="text-sm md:text-base text-ayda-gray-dark">
            The sperm used for sperm donation procedures are imported from the
            European Sperm Bank in Denmark, which has the largest sperm donor
            pool in Europe , and are approved by the TRNC Ministry of Health .
            The eggs used for egg donor procedures are the eggs we collect
            ourselves with the follicle monitoring we follow up in our hospital;
            fresh eggs are given to the recipient (you) and fertilized with
            sperm on the same day. Egg donors are selected in accordance with
            the TRNC Ministry of Health criteria, your blood type and the
            criteria you are looking for in a donor . Your MESA, TESE, MICROTESE
            procedures are performed by our expert Urologists. Before undergoing
            sperm collection surgeries, you must go through the treatment
            process that our urologists have prescribed for you. The genetic
            screening applied to your embryos is performed in our genetic
            laboratory within our hospital. In this way, the risk that may arise
            from carrying embryo pieces is eliminated and we can obtain faster
            results . Your embryos are stored in the embryo storage rooms in our
            hospital and are regularly checked and maintained.
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
