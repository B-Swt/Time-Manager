import React from "react";
import Box from "./components/Box";
import MiddleBox from "./components/MiddleBox";
import BottomBox from "./components/BottomBox";

export const ManagerDashboard: React.FC = () => {
  return (
      <div style={styles.container}>
        <div style={styles.topContainer}>
          <Box title="Today total time" content="8:30"/>
          <Box title="Active employees" content="15"/>
          <Box title="Weekly Avg" content="42"/>
          <Box title="Late Arrival" content="7:15"/>
        </div>
        <div>
          <MiddleBox />
        </div>
        <div>
          <BottomBox />
        </div>
      </div>
  );
};

const styles = {
  container: {
    flex: 1,
    flexDirection: "column" as const,
    display: "flex",
    gap: "20px",
  },
  topContainer: {
    display: "flex",
    gap: "20px",
    marginBottom: "20px",
  },
};

