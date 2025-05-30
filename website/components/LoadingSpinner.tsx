import React from "react";

type Props = {};

const LoadingSpinner = (props: Props) => {
  return (
    <div className="animate-spin border-t-2 border-white border-solid rounded-full w-4 h-4" />
  );
};

export default LoadingSpinner;
