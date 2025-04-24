"use client";
import { faArrowDown } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useRef, useState } from "react";

type Props = {
  question: string;
  answer: string;
};

const Faq = ({ question, answer }: Props) => {
  const [active, setActive] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  return (
    <div className="border p-2 rounded-md border-ayda-blue h-fit transition-all duration-300">
      {/* question */}
      <div
        onClick={() => setActive(!active)}
        className="flex items-center justify-between gap-2 cursor-pointer"
      >
        <p className="text-sm md:text-lg text-ayda-pink-light capitalize font-medium mb-2">
          {question}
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
      >
        {answer}
      </div>
    </div>
  );
};

export default Faq;
