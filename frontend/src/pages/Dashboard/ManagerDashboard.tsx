import React, { useEffect, useState } from "react";
import Box from "./components/Box";
import MiddleBox from "./components/MiddleBox";
import BottomBox from "./components/BottomBox";
import { useSelector } from "react-redux";

export const ManagerDashboard: React.FC = () => {
  const [clocks, setClocks] = useState(useSelector((state: any) => state.clockData.clockHistory));

  useEffect(() => {
    console.log("Clocks data updated:", clocks);
  }, [clocks]);

  return (
      <div style={styles.container}>
        <div style={styles.topContainer}>
          <Box title="Today total time" content="Coming soon"/>
          <Box title="Active employees" content="Coming soon"/>
          <Box title="Weekly Avg" content="Coming soon"/>
          <Box title="Late Arrival" content="Coming soon"/>
        </div>
        <div>
          <MiddleBox clocks={clocks} />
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

