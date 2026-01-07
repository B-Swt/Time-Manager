import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { getClocks, updateClock } from "../../api/requests";
import type { RootState } from "../../store";
import "./index.css";
import type { Clock } from "../../types/types";

export const TimeClock = () => {
   const clocks = useSelector((state: RootState) => state.clockData.clockHistory);
   const userId = useSelector((state: RootState) => state.userData.user?._id) || "";
   const userFirstName = useSelector((state: RootState) => state.userData.user?.firstName) || "";
   const userLastName = useSelector((state: RootState) => state.userData.user?.lastName) || "";
   const userRole = useSelector((state: RootState) => state.userData.user?.role) || "";
   const [currentTime, setCurrentTime] = useState(new Date().toLocaleString());
   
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
      ? clocks.filter((clock: Clock) => clock.userId === userId)
      : clocks;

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
               <h1 className="clock-title-small">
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
                           <div className="clock-time-container">
                              {clock.departure_time && <p className="clock-title-small clock-label-depart">Departure {new Date(clock.departure_time).toLocaleString()} — {clock.userFirstName} {clock.userLastName}</p>}
                           </div>
                        </div>
                     ))}
                  </>
               }
            </div>
         </div >
      </>
   )
}