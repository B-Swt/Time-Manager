import type { CSSProperties } from "react";
import type { User } from "../../types/types";

interface UsersTableProps {
 users?: User[];
 setSelectedUser: (user: User) => void;
 setEditUserForm: (val: boolean) => void;
}

export const UsersTable = ({ users = [], setSelectedUser, setEditUserForm }: UsersTableProps) => {
 return (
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
         <button style={{ ...styles.actionButton, ...styles.deleteButton }}>Delete</button>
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