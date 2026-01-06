import React from "react";
import Box from "./components/Box";
import MiddleBox from "./components/MiddleBox";
import BottomBox from "./components/BottomBox";

export const EmployeeDashboard: React.FC = () => {
  return (
      <div style={styles.container}>
        <div style={styles.topContainer}>
          <Box title="My total time" content={2}/>
          <Box title="My activitities" content={2}/>
          <Box title="Weekly Avg" content={2} />
          <Box title="Late Arrival" content={2}/>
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

