import React from "react";
import Box from "./components/Box";
import MiddleBox from "./components/MiddleBox";
import BottomBox from "./components/BottomBox";
import { useSelector } from "react-redux";

export const ManagerDashboard: React.FC = () => {
  const clocks = useSelector((state: any) => state.clockData.clockHistory);
  const kpis = useSelector((state: any) => state.loadedData.detail.kpis);
  const users = useSelector((state: any) => state.loadedData.detail.users);
  const teams = useSelector((state: any) => state.loadedData.detail.teams);

  const getTotalEmployees = () => {
    return users.filter((user: any) => user.role === 'employee').length;
  }

  const getTodayClocks = () => {
    const today = new Date().toISOString().split('T')[0];
    return clocks.filter((clock: any) => 
      (clock.arrival_time && clock.arrival_time.startsWith(today)) ||
      (clock.departure_time && clock.departure_time.startsWith(today))
    ).length;
  }

  const getActiveUsers = () => {
    const today = new Date().toISOString().split('T')[0];
    const activeUserIds = new Set(
      clocks
        .filter((clock: any) => clock.arrival_time && clock.arrival_time.startsWith(today))
        .map((clock: any) => clock.userId)
    );
    return activeUserIds.size;
  }

  return (
      <div style={styles.container}>
        <div style={styles.topContainer}>
          <Box title="Total Employees" content={getTotalEmployees()}/>
          <Box title="Active Teams" content={kpis?.totalTeams || teams.length || 0}/>
          <Box title="Today's Clocks" content={getTodayClocks()}/>
          <Box title="Active Today" content={getActiveUsers()}/>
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

