import type { CSSProperties } from "react";
import { useState } from "react";
import { deleteUser, getUsers } from "../../api/requests";
import type { User } from "../../types/types";

interface UsersTableProps {
 users?: User[];
 setSelectedUser: (user: User) => void;
 setEditUserForm: (val: boolean) => void;
}

export const UsersTable = ({ users = [], setSelectedUser, setEditUserForm }: UsersTableProps) => {
 const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);
 const [userToDelete, setUserToDelete] = useState<User | null>(null);

 const handleShowDeleteModal = (user: User) => {
  setUserToDelete(user);
  setShowDeleteModal(true);
 };

 const handleDeleteUser = async (userToDelete: User) => {
  if (userToDelete) {
   await deleteUser(userToDelete._id);
  }
  await getUsers();
  setShowDeleteModal(false);
  setUserToDelete(null);
 };

 const handleCancelDelete = () => {
  setShowDeleteModal(false);
  setUserToDelete(null);
 };

 return (
  <>
   <div style={styles.table}>
    <table style={styles.tableElement}>
     <thead>
      <tr style={styles.headerRow}>
       <th style={styles.headerCell}>Name</th>
       <th style={styles.headerCell}>Team</th>
       <th style={styles.headerCell}>Email</th>
       <th style={styles.headerCell}>Phone</th>
       <th style={styles.headerCell}>Role</th>
       <th style={styles.headerCell}>Actions</th>
      </tr>
     </thead>
     <tbody>
      {users.length > 0 ? (
       users.map((user) => (
        <tr key={user._id} style={styles.row}>
         <td style={styles.cell}>{user.lastName} {user.firstName}</td>
         <td style={styles.cell}>{user.team}</td>
         <td style={styles.cell}>{user.email}</td>
         <td style={styles.cell}>{user.phoneNumber}</td>
         <td style={styles.cell}>{user.role}</td>
         <td style={styles.cell}>
          <button style={styles.actionButton} onClick={() => {
           setSelectedUser(user)
           setEditUserForm(true);
          }}>
           Edit
          </button>
          <button style={{ ...styles.actionButton, ...styles.deleteButton }} onClick={() => handleShowDeleteModal(user)}>Delete</button>
         </td>
        </tr>
       ))
      ) : (
       <tr>
        <td colSpan={6} style={styles.emptyCell}>
         No users found
        </td>
       </tr>
      )}
     </tbody>
    </table>
   </div>

   {showDeleteModal && userToDelete && (
    <div style={styles.modalOverlay}>
     <div style={styles.modalContainer}>
      <h3 style={styles.modalTitle}>Confirm Delete</h3>
      <p style={styles.modalText}>
       Are you sure you want to delete user <strong>{userToDelete.firstName} {userToDelete.lastName}</strong>?
       <br />
       This action cannot be undone.
      </p>
      <div style={styles.modalButtons}>
       <button style={styles.cancelButton} onClick={handleCancelDelete}>
        Cancel
       </button>
       <button style={styles.confirmDeleteButton} onClick={() => handleDeleteUser(userToDelete)}>
        Delete
       </button>
      </div>
     </div>
    </div>
   )}
  </>
 );
}

const styles: {
 table: CSSProperties;
 button: CSSProperties;
 title: CSSProperties;
 tableElement: CSSProperties;
 headerRow: CSSProperties;
 headerCell: CSSProperties;
 row: CSSProperties;
 cell: CSSProperties;
 statusBadge: CSSProperties;
 actionButton: CSSProperties;
 deleteButton: CSSProperties;
 emptyCell: CSSProperties;
 modalOverlay: CSSProperties;
 modalContainer: CSSProperties;
 modalTitle: CSSProperties;
 modalText: CSSProperties;
 modalButtons: CSSProperties;
 cancelButton: CSSProperties;
 confirmDeleteButton: CSSProperties;
} = {
 table: {
  backgroundColor: "#fff",
  borderRadius: 12,
  display: "flex",
  flexDirection: "column",
  border: "solid 1px #E4E7EC"
 },
 tableElement: {
  width: "100%",
  borderCollapse: "collapse",
  borderSpacing: 0,
 },
 headerRow: {
  backgroundColor: "#F9FAFB",
  borderBottom: "1px solid #E4E7EC",
 },
 headerCell: {
  padding: "12px 16px",
  textAlign: "left",
  fontWeight: 600,
  fontSize: 14,
  color: "#374151",
  borderBottom: "1px solid #E4E7EC",
  borderRadius: 12,
 },
 row: {
  borderBottom: "1px solid #F3F4F6",
 },
 cell: {
  padding: "16px",
  fontSize: 14,
  color: "#374151",
  borderBottom: "1px solid #F3F4F6",
  textAlign: "left"
 },
 statusBadge: {
  padding: "4px 12px",
  borderRadius: 16,
  fontSize: 12,
  fontWeight: 500,
  display: "inline-block",
 },
 actionButton: {
  backgroundColor: "#6B7280",
  color: "white",
  border: "none",
  borderRadius: 6,
  padding: "6px 12px",
  fontSize: 12,
  cursor: "pointer",
  marginRight: 8,
 },
 deleteButton: {
  backgroundColor: "#DC2626",
 },
 emptyCell: {
  padding: "32px 16px",
  textAlign: "center",
  color: "#9CA3AF",
  fontSize: 14,
 },
 modalOverlay: {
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
 modalContainer: {
  backgroundColor: "white",
  borderRadius: 12,
  padding: 24,
  maxWidth: 400,
  width: "90%",
  boxShadow: "0 10px 25px rgba(0, 0, 0, 0.2)"
 },
 modalTitle: {
  fontSize: 20,
  fontWeight: 600,
  color: "#374151",
  marginBottom: 16,
  marginTop: 0
 },
 modalText: {
  fontSize: 14,
  color: "#6B7280",
  marginBottom: 24,
  lineHeight: 1.5
 },
 modalButtons: {
  display: "flex",
  justifyContent: "flex-end",
  gap: 12
 },
 cancelButton: {
  backgroundColor: "#F3F4F6",
  color: "#374151",
  border: "none",
  borderRadius: 6,
  padding: "8px 16px",
  fontSize: 14,
  cursor: "pointer"
 },
 confirmDeleteButton: {
  backgroundColor: "#DC2626",
  color: "white",
  border: "none",
  borderRadius: 6,
  padding: "8px 16px",
  fontSize: 14,
  cursor: "pointer"
 },
 button: {
  backgroundColor: "#111827",
  padding: "12px 48px",
  color: "#ffffffff",
  border: "none",
  borderRadius: 12,
  fontSize: 14,
 },
 title: {
  color: "black",
  fontSize: 18,
  fontWeight: 600
 }
}