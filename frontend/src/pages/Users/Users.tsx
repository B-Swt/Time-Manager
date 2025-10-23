import { useEffect, useState, type CSSProperties } from "react";
import { useSelector } from "react-redux";
import { getUsers } from "../../api/requests";
import type { RootState } from "../../store/index";
import { Signup } from "../auth/Signup";
import { TopBar } from "./TopBar";
import { UsersTable } from "./UsersTable";

export const Users = () => {
 const users = useSelector((state: RootState) => state.loadedData.detail.users)
 const [showSignupForm, setShowSignupForm] = useState<boolean>(false);

 useEffect(() => {
  getUsers();
 }, [])

 const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
  if (e.target === e.currentTarget) {
   setShowSignupForm(false);
  }
 }

 return (
  <>
   <div>
    <TopBar setShowSignupForm={setShowSignupForm} />
   </div>
   <div style={{ marginTop: 25 }}>
    <UsersTable users={users} />
   </div>
   {showSignupForm &&
    <div style={styles.overlay} onClick={handleOverlayClick}>
     <div style={styles.signupContainer}>
      <Signup />
     </div>
    </div>
   }
  </>
 )
}


const styles: { signupContainer: CSSProperties; overlay: CSSProperties } = {
 overlay: {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  backgroundColor: "rgba(0, 0, 0, 0.5)",
  zIndex: 1000,
  display: "flex",
  justifyContent: "center",
  alignItems: "center"
 },
 signupContainer: {
  position: "relative",
  backgroundColor: "white",
  borderRadius: 12,
  boxShadow: "0 10px 25px rgba(0, 0, 0, 0.2)"
 }
}