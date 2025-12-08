import React from "react";
import { ManagerLayout } from "../../components/Layout/ManagerLayout";

export const ManagerDashboard: React.FC = () => {
  return (
    <ManagerLayout>
      <div style={styles.container}>
        {/* Waiting Darryl's work to merge or delete this file */}
      </div>
    </ManagerLayout>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    padding: "40px",
    minHeight: "100vh",
  },
};

