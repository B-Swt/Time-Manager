import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { getClocks, updateClock } from "../../api/requests";
import type { RootState } from "../../store";
import "./index.css";
import type { Clock } from "../../types/types";

export const TimeClock = () => {
   const clocks = useSelector((state: RootState) => state.clockData.clockHistory);
   const { currentEmployee } = useSelector((state: RootState) => state.employeeData);
   const userData = useSelector((state: RootState) => state.userData.user);

   // Utiliser l'employé sélectionné s'il existe, sinon l'utilisateur courant
   const userId = currentEmployee?._id || userData?._id || "";
   const userFirstName = currentEmployee?.firstName || userData?.firstName || "";
   const userLastName = currentEmployee?.lastName || userData?.lastName || "";
   const userRole = currentEmployee?.role || userData?.role || "";
   const [currentTime, setCurrentTime] = useState(new Date().toLocaleString());

   const recentClocks = [...clocks]
      .sort((a: Clock, b: Clock) => {
         const timeA = new Date(a.arrival_time || a.departure_time || 0).getTime();
         const timeB = new Date(b.arrival_time || b.departure_time || 0).getTime();
         return timeB - timeA;
      })
      .slice(0, 20);

   useEffect(() => {
      const interval = setInterval(() => {
         setCurrentTime(new Date().toLocaleString());
      }, 1000);
      return () => clearInterval(interval);
   }, []);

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

   const filteredClocks =
      userRole && (userRole !== "manager" && userRole !== "admin")
         ? recentClocks.filter((clock: Clock) => clock.userId === userId)
         : recentClocks;

   return (
      <>
         {userRole && (userRole !== "manager" && userRole !== "admin") &&
            <div className="clock-topbar">
               <div>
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
               <div className="clock-current-time-container">
                  <p className="clock-current-time-value">{currentTime}</p>
               </div>
            </div>
         }
         <div className="clock-container">
            <div>
               <h1 className="clock-title">
                  Recent entries
               </h1>
            </div>
            <div>
               {filteredClocks && filteredClocks.length === 0 ?
                  <p style={{ fontSize: '32px', color: '#000' }}>No clock entries yet</p> :
                  <>
                     {filteredClocks.map((clock, index) => (
                        <div key={index}>
                           {clock.arrival_time &&
                              <div className="clock-time-container">
                                 <p className="clock-title-small clock-label-arrival">Arrival {new Date(clock.arrival_time).toLocaleString()} — {clock.userFirstName} {clock.userLastName}</p>
                              </div>
                           }
                           {clock.departure_time &&
                              <div className="clock-time-container">
                                 <p className="clock-title-small clock-label-depart">Departure {new Date(clock.departure_time).toLocaleString()} — {clock.userFirstName} {clock.userLastName}</p>
                              </div>
                           }
                        </div>
                     ))}
                  </>
               }
            </div>
         </div >
      </>
   )
}