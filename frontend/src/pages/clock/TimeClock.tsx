import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { getClocks, updateClock } from "../../api/requests";
import type { RootState } from "../../store";
import "./index.css";

export const TimeClock = () => {
 const clocks = useSelector((state: RootState) => state.clockData.clockHistory);
 const [userId, setUserId] = useState<string>(useSelector((state: RootState) => state.userData.user?._id) || "");
 const [userFirstName, setUserFirstName] = useState<string>(useSelector((state: RootState) => state.userData.user?.firstName) || "");
 const [userLastName, setUseLastName] = useState<string>(useSelector((state: RootState) => state.userData.user?.lastName) || "");
 const [userRole, setUserRole] = useState<string>(useSelector((state: RootState) => state.userData.user?.role) || "");

 const handleSaveArrivalTime = async (userId: string) => {
  const current_time = new Date().toISOString();
  const payload = {
   userId,
   userFirstName,
   userLastName,
   arrival_time: current_time
  }

  await updateClock(payload);
  getClocks();
 }

 const handleSaveDepartTime = async (userId: string) => {
  const current_time = new Date().toISOString();
  const payload = {
   userId,
   userFirstName,
   userLastName,
   departure_time: current_time
  }

  await updateClock(payload);
  getClocks();
 }

 useEffect(() => {
  getClocks();
 }, [])

 return (
  <>
  {userRole && (userRole !== "manager" && userRole !== "admin") &&
   <div className="clock-topbar">
    <div className="clock-title-container">
     <h1 className="clock-title">
      Clock In / Out
     </h1>
    </div>
    <div className="clock-buttons-container">
     <button className="clock-button-primary" onClick={() => handleSaveArrivalTime(userId)} >
      Clock In
     </button>
     <button className="clock-button-secondary" onClick={() => handleSaveDepartTime(userId)} >
      Clock Out
     </button>
    </div>
   </div>
}
   <div className="clock-container">
    <div>
     <h1 className="clock-title-small">
      Recent entries
     </h1>
    </div>
    <div>
     {clocks.map((clock, index) => (
      <div key={index}>
       {clock.arrival_time &&
        <div className="clock-time-container">
         <p className="clock-title-small clock-label-arrival">Arrival {new Date(clock.arrival_time).toLocaleString()} — {clock.userFirstName} {clock.userLastName}</p>
        </div>
       }
       <div className="clock-time-container">
        {clock.departure_time && <p className="clock-title-small clock-label-depart">Departure {new Date(clock.departure_time).toLocaleString()} — {clock.userFirstName} {clock.userLastName}</p>}
       </div>
      </div>
     ))}
    </div>
   </div >
  </>
 )
}