import Richtext from "@/components/richtext/Richtext";
import React from "react";

type Props = {};

const page = (props: Props) => {
  return (
    <section className="min-h-[400px] bg-white rounded-lg p-4">
      <Richtext />
    </section>
  );
};

export default page;
