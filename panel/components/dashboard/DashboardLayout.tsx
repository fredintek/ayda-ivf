import React from "react";
import Sidebar from "./sidebar/Sidebar";

type Props = {
  children: React.ReactNode;
};

const DashboardLayout = ({ children }: Props) => {
  return (
    <main className="flex-1 flex">
      <Sidebar />
      <div className="border flex-1 p-4 bg-blue-300">{children}</div>
    </main>
  );
};

export default DashboardLayout;
