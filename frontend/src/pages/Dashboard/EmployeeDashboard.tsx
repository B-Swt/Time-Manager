import React from "react";
import Box from "./components/Box";
import MiddleBox from "./components/MiddleBox";
import BottomBox from "./components/BottomBox";
import { useSelector } from "react-redux";

export const EmployeeDashboard: React.FC = () => {
  const clocks = useSelector((state: any) => state.clockData.clockHistory);
  const currentUser = useSelector((state: any) => state.userData.user);
  const LATE_HOUR = 9;

  const myClocks = clocks.filter((clock: any) => 
    clock.userId === currentUser._id ||
    clock.userId?._id === currentUser._id ||
    String(clock.userId) === String(currentUser._id)
  );

  const arrivalsWithTime = myClocks.filter((clock: any) => clock.arrival_time);
  const totalArrivals = arrivalsWithTime.length;
  
  const lateArrivals = arrivalsWithTime.filter((clock: any) => {
    const arrivalTime = new Date(clock.arrival_time);
    const arrivalHour = arrivalTime.getHours();

    return arrivalHour > LATE_HOUR;
  }).length;

  const onTimeArrivals = totalArrivals - lateArrivals;

  const calculatePercentage = (part: number, total: number) => {
    if (total === 0) return 0;
    return Math.round((part / total) * 100);
  }

  return (
      <div className="dashboard-container">
        <div className="dashboard-top-container">
          <Box noGauge title="Number of arrivals" content={totalArrivals}/>
          <Box noGauge title="On Time" content={onTimeArrivals} />
          <Box noGauge title="Late Arrival" content={lateArrivals}/>
          <Box noGauge title="On Time Percentage" content={`${calculatePercentage(onTimeArrivals, totalArrivals)}%`} />
        </div>
        <div>
          <MiddleBox clocks={myClocks} />
        </div>
        <div>
          <BottomBox />
        </div>
      </div>
  );
};

