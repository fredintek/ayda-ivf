import { useLocale } from "next-intl";
import Image from "next/image";
import React from "react";

type Props = {
  sectionObj: any;
};

const DynamicContentRender = ({ sectionObj }: Props) => {
  const locale = useLocale();
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col lg:flex-row gap-6 items-center">
        {/* image */}
        {sectionObj?.image && sectionObj?.image?.length > 0 && (
          <div className="lg:flex-[0.35] shrink-0 w-full max-w-[600px] lg:min-w-[300px] aspect-video lg:aspect-square relative">
            <Image
              unoptimized
              fill
              src={`${process.env.NEXT_PUBLIC_API_UPLOADS}${sectionObj?.image[0]}`}
              alt="ayda-ceo"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              priority
              className="w-full h-full object-contain"
            />
          </div>
        )}

        {/* texts */}
        <div className="flex-1 flex flex-col gap-2">
          {/* disclaimer text */}
          {Object.keys(sectionObj?.disclaimer).length > 0 && (
            <div
              dangerouslySetInnerHTML={{
                __html: sectionObj?.disclaimer[locale],
              }}
              className="text-ayda-black text-sm md:text-base capitalize font-medium text-center"
            />
          )}

          {/* title */}
          <p className="text-sm md:text-base text-ayda-pink-light capitalize font-medium text-center">
            {sectionObj?.title[locale]}
          </p>

          {/* description */}
          <div
            dangerouslySetInnerHTML={{
              __html: sectionObj?.description[locale],
            }}
            className="text-sm md:text-base text-ayda-gray-dark flex flex-col gap-1"
          />
        </div>
      </div>

      {/* table-data */}
      {sectionObj?.table && Object.keys(sectionObj?.table).length > 0 && (
        <div className="overflow-x-auto mt-3">
          <table className="min-w-full border border-gray-300 text-xs md:text-sm">
            <thead>
              <tr className="bg-gray-100">
                {sectionObj?.table.headers.map((header: any, index: number) => (
                  <th
                    key={index}
                    className="text-left p-3 border-b border-gray-300 font-semibold"
                  >
                    {header[locale] ?? ""}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sectionObj?.table.rows.map((row: any, rowIndex: number) => (
                <tr
                  key={rowIndex}
                  className="hover:bg-gray-50 transition-colors"
                >
                  {sectionObj?.table.headers.map(
                    (header: any, colIndex: number) => (
                      <td
                        key={colIndex}
                        className="p-3 border-b border-gray-300"
                      >
                        {row[header[locale]][locale] ?? ""}
                      </td>
                    )
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default DynamicContentRender;
