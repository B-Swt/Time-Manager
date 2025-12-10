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

  const getArrivalsCount = () => {
    return clocks.filter((clock: any) => clock.arrival_time).length;
  }

  const getDeparturesCount = () => {
    return clocks.filter((clock: any) => clock.departure_time).length;
  } 

  const getDailyArrivals = () => {
    const today = new Date().toISOString().split('T')[0];
    return clocks.filter((clock: any) => clock.arrival_time && clock.arrival_time.startsWith(today)).length;
  }

  const getDailyDepartures = () => {
    const today = new Date().toISOString().split('T')[0];
    return clocks.filter((clock: any) => clock.departure_time && clock.departure_time.startsWith(today)).length;
  }

  return (
      <div style={styles.container}>
        <div style={styles.topContainer}>
          <Box title="Today arrivals" content={getDailyArrivals().toString()}/>
          <Box title="Today departures" content={getDailyDepartures().toString()}/>
          <Box title="Weekly arrivals" content={getArrivalsCount().toString()}/>
          <Box title="Weekly departures" content={getDeparturesCount().toString()}/>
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

