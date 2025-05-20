"use client";
import { faArrowDown } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useLocale } from "next-intl";
import React, { useRef, useState } from "react";

type Props = {
  question: any;
  answer: any;
};

const Faq = ({ question, answer }: Props) => {
  const [active, setActive] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const locale = useLocale();

  return (
    <div className="border p-2 rounded-md border-ayda-blue h-fit transition-all duration-300">
      {/* question */}
      <div
        onClick={() => setActive(!active)}
        className="flex items-center justify-between gap-2 cursor-pointer"
      >
        <p className="text-sm md:text-lg text-ayda-pink-light capitalize font-medium mb-2">
          {question[locale]}
        </p>
        <div
          className={`w-5 h-5 md:w-8 md:h-8 rounded-md bg-ayda-pink-dark p-2 hover:bg-ayda-blue transition-all duration-300 ease-in flex justify-center items-center my-2 md:my-4 ${
            active ? "rotate-180" : "rotate-0"
          }`}
        >
          <FontAwesomeIcon
            icon={faArrowDown}
            className="text-white text-sm md:text-xl"
          />
        </div>
      </div>

      {/* answer with animated height */}
      <div
        ref={contentRef}
        style={{
          maxHeight: active ? contentRef.current?.scrollHeight : 0,
          transition: "max-height 0.3s ease",
          overflow: "hidden",
        }}
        className="text-sm md:text-base text-ayda-gray-dark"
        dangerouslySetInnerHTML={{ __html: answer[locale] }}
      />
    </div>
  );
};

export default Faq;
