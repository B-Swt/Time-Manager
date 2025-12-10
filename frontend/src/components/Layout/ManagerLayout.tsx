import React from "react";

interface ManagerLayoutProps {
  children: React.ReactNode;
}

export const ManagerLayout: React.FC<ManagerLayoutProps> = ({ children }) => {
  return (
    <div style={styles.container}>
      <main style={styles.main}>{children}</main>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    display: "flex",
    minHeight: "100vh",
    width: "100%",
  },
  main: {
    flex: 1,
    padding: "0",
    minHeight: "100vh",
  },
};
