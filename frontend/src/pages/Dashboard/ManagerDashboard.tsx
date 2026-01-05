import React from "react";
import Box from "./components/Box";
import MiddleBox from "./components/MiddleBox";
import BottomBox from "./components/BottomBox";
import { useSelector } from "react-redux";
import type { RootState } from "../../store";
import type { Clock } from "../../types/types";

export const ManagerDashboard: React.FC = () => {
  const clocks = useSelector((state: RootState) => state.clockData.clockHistory);

  const getArrivalsCount = () => {
    return clocks.filter((clock: Clock) => clock.arrival_time).length;
  }

  const getDeparturesCount = () => {
    return clocks.filter((clock: Clock) => clock.departure_time).length;
  } 

  const getDailyArrivals = () => {
    const today = new Date().toISOString().split('T')[0];
    return clocks.filter((clock: Clock) => clock.arrival_time && clock.arrival_time.startsWith(today)).length;
  }

  const getDailyDepartures = () => {
    const today = new Date().toISOString().split('T')[0];
    return clocks.filter((clock: Clock) => clock.departure_time && clock.departure_time.startsWith(today)).length;
  }

  return (
      <div style={styles.container}>
        <div style={styles.topContainer}>
          <Box title="Today arrivals" content={getDailyArrivals()}/>
          <Box title="Today departures" content={getDailyDepartures()}/>
          <Box title="Weekly arrivals" content={getArrivalsCount()}/>
          <Box title="Weekly departures" content={getDeparturesCount()}/>
        </div>
        <div>
          <BottomBox />
        </div>
        <div>
          <MiddleBox clocks={clocks} />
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
  },
};

