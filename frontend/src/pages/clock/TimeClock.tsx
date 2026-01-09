import { use, useEffect, useState } from "react";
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
   const [arrivalTime, setArrivalTime] = useState<string | null>(null);
   const [departTime, setDepartTime] = useState<string | null>(null);
   const [dailySent, setDailySent] = useState<boolean>(false);

   useEffect(() => {
      if(checkIfClockExists()) {
         setDailySent(true);
      } else {
         setDailySent(false);
      }
   }, [clocks]);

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
      setArrivalTime(current_time);
   }

   const handleSaveDepartTime = async (userId: string) => {
      const current_time = new Date().toISOString();
      setDepartTime(current_time);
   }


   const handleSaveClock = async (userId: string) => {
      const payload = {
         userId,
         userFirstName,
         userLastName,
         departure_time: departTime,
         arrival_time: arrivalTime,
      };

      if (checkIfClockExists()) {
         alert("Clock entry for today already exists.");
         return;
      }

      await updateClock(payload);
      getClocks();
      setDailySent(true);
   }

   useEffect(() => {
      getClocks();
   }, [])

   const checkIfClockExists = () => {
      const today = new Date();
      return clocks.some((clock: Clock) => {
         const clockDate = new Date(clock.arrival_time || clock.departure_time || 0);
         return clock.userId === userId &&
            clockDate.getDate() === today.getDate() &&
            clockDate.getMonth() === today.getMonth() &&
            clockDate.getFullYear() === today.getFullYear();
      });
   }
   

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
                     <button className="clock-button-primary" disabled={dailySent} onClick={() => { handleSaveArrivalTime(userId); }} >
                        {dailySent ? "Already Sent" : "Clock In"}
                     </button>
                     <button className="clock-button-secondary" disabled={dailySent} onClick={() => { handleSaveDepartTime(userId); }} >
                        {dailySent ? "Already Sent" : "Clock Out"}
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
                  Daily clock
               </h1>
            </div>
            <div>
               {arrivalTime &&
                  <div className="clock-time-container">
                     <p className="clock-title-small clock-label-arrival">Today Arrival {new Date(arrivalTime).toLocaleString()} — {userFirstName} {userLastName}</p>
                  </div>
               }
               {departTime &&
                  <div className="clock-time-container">
                     <p className="clock-title-small clock-label-depart">Today Depart {new Date(departTime).toLocaleString()} — {userFirstName} {userLastName}</p>
                  </div>
               }
            </div>
            {arrivalTime && departTime &&
               <div className="clock-save-button-container">
                  <button className="clock-button-save" disabled={dailySent} onClick={() => { handleSaveClock(userId); }} >
                     {dailySent ? "Already Sent" : "Send today's clock"}
                  </button>
               </div>
            }
            {dailySent &&
               <div>
                  <h1 className="wait-message">Wait tomorrow to add a new clock entry..</h1>
               </div>
            }
         </div>
         <div className="clock-container">
            <div>
               <h1 className="clock-title">
                  Last entries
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