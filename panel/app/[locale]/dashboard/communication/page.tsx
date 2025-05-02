import SectionBuilder from "@/components/sectionBuilder/SectionBuilder";
import SectionBuilderEdit from "@/components/sectionBuilder/SectionBuilderEdit";
import React from "react";

type Props = {};

const page = (props: Props) => {
  return (
    <section className="min-h-[400px] bg-white rounded-lg p-4">
      <SectionBuilder />
      <SectionBuilderEdit />
    </section>
  );
};

export default page;
