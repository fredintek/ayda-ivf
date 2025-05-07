import React from "react";

type Props = {
  children: React.ReactNode;
};

const AuthLayout = ({ children }: Props) => {
  return (
    <div className="w-dvw min-h-[calc(100dvh-120px)] flex flex-col justify-center items-center overflow-y-auto py-10">
      {children}
    </div>
  );
};

export default AuthLayout;
