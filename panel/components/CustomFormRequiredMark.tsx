import React from "react";

type Props = {
  label: React.ReactNode;
  info: { required: boolean };
};

const CustomFormRequiredMark = ({ info, label }: Props) => {
  return (
    <span className="inline-flex items-center">
      {label}
      {info.required && <span className="text-red-500 ml-1">*</span>}
    </span>
  );
};

export default CustomFormRequiredMark;
