import { useEffect, useState, type CSSProperties } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { fetchDataToStores } from "../../api/requests";
import type { RootState } from "../../store/index";
import type { Employee } from "../../types/types";
import { Signup } from "../auth/Signup";
import { EditUser } from "./EditUser";
import { TopBar } from "./TopBar";
import { UsersTable } from "./UsersTable";
import { ManagerLayout } from "../../components/Layout/ManagerLayout";

export const Users = () => {
 const navigate = useNavigate();
 const currentUser = useSelector((state: RootState) => state.userData.currentUser);
 const users = useSelector((state: RootState) => state.loadedData.detail.employees)
 const [showSignupForm, setShowSignupForm] = useState<boolean>(false);
 const [editUserForm, setEditUserForm] = useState<boolean>(false);
 const [selectedUser, setSelectedUser] = useState<Employee>();

 useEffect(() => {
  fetchDataToStores();
 }, [editUserForm, showSignupForm]);

 const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
  if (e.target === e.currentTarget) setShowSignupForm(false);
 }

 // Check if user is authenticated
 if (!currentUser) {
  return (
   <div style={styles.accessDenied}>
    <h2>Authentication Required</h2>
    <p>You need to be logged in to view users.</p>
    <p>
     Please <a href="/signin" style={styles.link}>sign in</a> or{" "}
     <a href="/signup" style={styles.link}>sign up</a> to continue.
    </p>
   </div>
  );
 }

 // Check if user is a manager
 if (currentUser.role !== "manager") {
  return (
   <ManagerLayout>
    <div style={styles.accessDenied}>
     <h2>Access Denied</h2>
     <p>You need to be a manager to access this page.</p>
     <button 
      onClick={() => navigate("/dashboard/employee")} 
      style={styles.backButton}
     >
      Go to Dashboard
     </button>
    </div>
   </ManagerLayout>
  );
 }

 return (
  <ManagerLayout>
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
  </ManagerLayout>
 )
}

const styles: { containerWindow: CSSProperties; overlay: CSSProperties; accessDenied: CSSProperties; link: CSSProperties; backButton: CSSProperties } = {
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
 },
 accessDenied: {
  backgroundColor: "white",
  borderRadius: "12px",
  padding: "40px",
  maxWidth: "600px",
  margin: "60px auto",
  textAlign: "center",
  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
 },
 link: {
  color: "#1a1a2e",
  fontWeight: "600",
  textDecoration: "underline",
 },
 backButton: {
  backgroundColor: "#1a1a2e",
  color: "white",
  border: "none",
  borderRadius: "8px",
  padding: "12px 24px",
  fontSize: "14px",
  fontWeight: "500",
  cursor: "pointer",
  marginTop: "20px",
  transition: "background-color 0.2s",
 },
}