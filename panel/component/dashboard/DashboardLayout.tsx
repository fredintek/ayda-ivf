import React from "react";

type Props = {
  children: React.ReactNode;
};

const DashboardLayout = ({ children }: Props) => {
  return (
    <div>
      <p>DashboardLayout</p>
      {children}
    </div>
  );
};

export default DashboardLayout;
