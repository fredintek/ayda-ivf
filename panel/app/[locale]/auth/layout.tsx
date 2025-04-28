import React from "react";

type Props = {
  children: React.ReactNode;
};

const AuthLayout = ({ children }: Props) => {
  return (
    <div className="w-dvw h-dvh flex flex-col justify-center items-center">
      {children}
    </div>
  );
};

export default AuthLayout;
