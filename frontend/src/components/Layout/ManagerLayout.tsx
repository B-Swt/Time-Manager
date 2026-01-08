import React from "react";
import "../index.css";

interface ManagerLayoutProps {
  children: React.ReactNode;
}

export const ManagerLayout: React.FC<ManagerLayoutProps> = ({ children }) => {
  return (
    <div className="manager-layout-container">
      <main className="manager-layout-main">{children}</main>
    </div>
  );
};