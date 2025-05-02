import React from "react";
import Sidebar from "./sidebar/Sidebar";

type Props = {
  children: React.ReactNode;
};

const DashboardLayout = ({ children }: Props) => {
  return (
    <main className="flex-1 flex">
      <Sidebar />
      <div className="border h-screen-minus-120 flex-1 p-4 bg-ayda-gray-light overflow-y-auto">
        {children}
      </div>
    </main>
  );
};

export default DashboardLayout;
