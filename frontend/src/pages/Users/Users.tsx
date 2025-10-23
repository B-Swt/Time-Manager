import { useEffect, useState, type CSSProperties } from "react";
import { useSelector } from "react-redux";
import { getTeams, getUsers } from "../../api/requests";
import type { RootState } from "../../store/index";
import type { Employee } from "../../types/types";
import { Signup } from "../auth/Signup";
import { EditUser } from "./EditUser";
import { TopBar } from "./TopBar";
import { UsersTable } from "./UsersTable";

export const Users = () => {
 const users = useSelector((state: RootState) => state.loadedData.detail.employees)
 const [showSignupForm, setShowSignupForm] = useState<boolean>(false);
 const [editUserForm, setEditUserForm] = useState<boolean>(false);
 const [selectedUser, setSelectedUser] = useState<Employee>();

 useEffect(() => {
  fetchData()
 }, []);

 const fetchData = async () => {
  await getUsers();
  await getTeams();
 }

 const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
  if (e.target === e.currentTarget) setShowSignupForm(false);
 }

 return (
  <>
   <div>
    <TopBar setShowSignupForm={setShowSignupForm} />
   </div>
   <div style={{ marginTop: 25 }}>
    <UsersTable users={users} setSelectedUser={setSelectedUser} setEditUserForm={setEditUserForm} />
   </div>
   {showSignupForm &&
    <div style={styles.overlay} onClick={handleOverlayClick}>
     <div style={styles.containerWindow}>
      <Signup setShowSignupForm={setShowSignupForm} />
     </div>
    </div>
   }

   {editUserForm &&
    <div style={styles.overlay} onClick={handleOverlayClick}>
     <div style={styles.containerWindow}>
      {selectedUser && <EditUser user={selectedUser} setEditUserForm={setEditUserForm} />}
     </div>
    </div>
   }
  </>
 )
}


const styles: { containerWindow: CSSProperties; overlay: CSSProperties } = {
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
 containerWindow: {
  position: "relative",
  backgroundColor: "white",
  borderRadius: 12,
  boxShadow: "0 10px 25px rgba(0, 0, 0, 0.2)"
 }
}