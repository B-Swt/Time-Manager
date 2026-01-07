import React from "react";
import Box from "./components/Box";
import MiddleBox from "./components/MiddleBox";
import BottomBox from "./components/BottomBox";
import { useSelector } from "react-redux";

export const ManagerDashboard: React.FC = () => {
  const clocks = useSelector((state: any) => state.clockData.clockHistory) || [];
  const kpis = useSelector((state: any) => state.loadedData.detail.kpis);
  const users = useSelector((state: any) => state.loadedData.detail.users);
  const teams = useSelector((state: any) => state.loadedData.detail.teams);

  const recentClocks = [...clocks]
    .sort((a: any, b: any) => {
      const timeA = a.arrival_time ? new Date(a.arrival_time).getTime() : 0;
      const timeB = b.arrival_time ? new Date(b.arrival_time).getTime() : 0;
      return timeB - timeA;
    })
    .slice(0, 20);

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
  
  const calculatePercentageOfActiveUsers = () => {
    const totalEmployees = getTotalEmployees();
    const activeUsers = getActiveUsers();
    if (totalEmployees === 0) return 0;
    return Math.round((activeUsers / totalEmployees) * 100);
  }

  return (
      <div className="dashboard-container">
        <div className="dashboard-top-container">
          <Box noGauge title="Total employees" content={getTotalEmployees()}/>
          <Box noGauge title="Active employees today" content={getActiveUsers()}/>
          <Box noGauge title="Active teams" content={kpis?.totalTeams || teams.length || 0}/>
          <Box noGauge title="Today's clocks" content={getTodayClocks()}/>
        </div>
        <Box noGauge title="Percentage of active employees today" content={`${calculatePercentageOfActiveUsers()}%`} />
        <div>
          <BottomBox />
        </div>
        <div>
          <MiddleBox clocks={recentClocks} />
        </div>
      </div>
  );
};

