import React from "react";
import Box from "./components/Box";
import MiddleBox from "./components/MiddleBox";
import BottomBox from "./components/BottomBox";
import { useSelector } from "react-redux";

export const EmployeeDashboard: React.FC = () => {
  const clocks = useSelector((state: any) => state.clockData.clockHistory);
  const currentUser = useSelector((state: any) => state.userData.user);

  // Filtrer uniquement les clocks de l'employé connecté
  const myClocks = clocks.filter((clock: any) => 
    clock.userId === currentUser._id ||
    clock.userId?._id === currentUser._id ||
    String(clock.userId) === String(currentUser._id)
  );

  // Calculer les arrivées à l'heure et en retard
  const arrivalsWithTime = myClocks.filter((clock: any) => clock.arrival_time);
  const totalArrivals = arrivalsWithTime.length;
  
  const lateArrivals = arrivalsWithTime.filter((clock: any) => {
    const arrivalTime = new Date(clock.arrival_time);
    const arrivalHour = arrivalTime.getHours();
    return arrivalHour > 9;
  }).length;

  const onTimeArrivals = totalArrivals - lateArrivals;

  return (
      <div style={styles.container}>
        <div style={styles.topContainer}>
          <Box title="My total time" content={2}/>
          <Box title="My activitities" content={2}/>
          <Box title="On Time" content={`${onTimeArrivals}/${totalArrivals}`} />
          <Box title="Late Arrival" content={`${lateArrivals}/${totalArrivals}`}/>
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

