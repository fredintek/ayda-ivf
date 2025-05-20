import { PageTypeEnum } from "@/constants/enum";
import React from "react";
import Default from "./Default";
import FAQ from "./FAQ";

type Props = {
  pageData: any;
};

const PageLayout = ({ pageData }: Props) => {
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
      {(pageData.type === PageTypeEnum.DEFAULT ||
        pageData.type === PageTypeEnum.TREATMENT) && (
        <Default pageData={pageData} />
      )}

      {pageData.type === PageTypeEnum.FAQ && <FAQ pageData={pageData} />}
    </div>
  );
};

export default PageLayout;
