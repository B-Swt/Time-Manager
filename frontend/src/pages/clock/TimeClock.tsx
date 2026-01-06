import { useEffect, type CSSProperties } from "react";
import { useSelector } from "react-redux";
import { getClocks, updateClock } from "../../api/requests";
import type { RootState } from "../../store";

export const TimeClock = () => {
 const clocks = useSelector((state: RootState) => state.clockData.clockHistory);
 const { currentEmployee } = useSelector((state: RootState) => state.employeeData);
 const userData = useSelector((state: RootState) => state.userData);
 
 // Use currentEmployee if available, otherwise fall back to userData
 const userId = currentEmployee?._id || userData.user._id || "";
 const userFirstName = currentEmployee?.firstName || userData.user.firstName || "";
 const userLastName = currentEmployee?.lastName || userData.user.lastName || "";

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
   <div style={styles.topBar}>
    <div>
     <h1 style={styles.title}>
      Clock In / Out
     </h1>
    </div>
    <div style={styles.buttonsContainer}>
     <button style={styles.buttonPrimary} onClick={() => handleSaveArrivalTime(userId)} >
      Clock In
     </button>
     <button style={styles.buttonSecondary} onClick={() => handleSaveDepartTime(userId)} >
      Clock Out
     </button>
    </div>
   </div>

   <div style={styles.container}>
    <div>
     <h1 style={styles.titleSmall}>
      Recent entries
     </h1>
    </div>
    <div>
     {clocks.map((clock, index) => (
      <div key={index}>
       {clock.arrival_time &&
        <div style={styles.timeContainer}>
         <p style={{ ...styles.titleSmall, ...styles.labelArrival }}>Arrival {new Date(clock.arrival_time).toLocaleString()} — {clock.userFirstName} {clock.userLastName}</p>
        </div>
       }
       <div style={styles.timeContainer}>
        {clock.departure_time && <p style={{ ...styles.titleSmall, ...styles.labelDepart }}>Departure {new Date(clock.departure_time).toLocaleString()} — {clock.userFirstName} {clock.userLastName}</p>}
       </div>
      </div>
     ))}
    </div>
   </div >
  </>
 )
}

const styles: { container: CSSProperties; topBar: CSSProperties; buttonPrimary: CSSProperties; buttonSecondary: CSSProperties; title: CSSProperties, titleSmall: CSSProperties; buttonsContainer: CSSProperties; labelArrival: CSSProperties; labelDepart: CSSProperties; timeContainer: CSSProperties } = {
 topBar: {
  backgroundColor: "#fff",
  borderRadius: 12,
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  padding: 20,
  border: "solid 1px #E4E7EC"
 },
 container: {
  border: '1px solid #e2e8f0',
  backgroundColor: '#fff',
  borderRadius: 12,
  padding: '20px',
  display: 'flex',
  flexDirection: "column",
 },
 buttonPrimary: {
  backgroundColor: "#111827",
  padding: "12px 48px",
  color: "#fff",
  border: "none",
  borderRadius: 12,
  fontSize: 14,
  cursor: "pointer"
 },
 title: {
  color: "black",
  fontSize: 16,
  fontWeight: 600

 },
 titleSmall: {
  color: "black",
  fontSize: 14,
  fontWeight: 400
 },
 buttonSecondary: {
  backgroundColor: "#fff",
  padding: "12px 48px",
  color: "#111827",
  border: "solid 1px #111827",
  borderRadius: 12,
  fontSize: 14,
  cursor: "pointer"
 },
 buttonsContainer: {
  display: 'flex',
  flexDirection: 'row',
  gap: 25
 },
 labelArrival: {
  backgroundColor: "#87ffcfff",
  padding: "8px 12px",
  borderRadius: 5,
  textAlign: "left",
  margin: 5
 },
 labelDepart: {
  backgroundColor: "#ffc6c6ff",
  padding: "8px 12px",
  borderRadius: 5,
  textAlign: "left",
  margin: 5
 },
 timeContainer: {
  margin: 0,
  padding: 0,
 },

}