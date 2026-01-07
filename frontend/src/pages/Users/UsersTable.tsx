import { useState } from "react";
import { deleteUser, getUsers } from "../../api/requests";
import type { User } from "../../types/types";
import "./index.css";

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
   <div className="users-table">
    <table className="users-table-element">
     <thead>
      <tr className="users-header-row">
       <th className="users-header-cell">Name</th>
       <th className="users-header-cell">Team</th>
       <th className="users-header-cell">Email</th>
       <th className="users-header-cell">Phone</th>
       <th className="users-header-cell">Role</th>
       <th className="users-header-cell">Actions</th>
      </tr>
     </thead>
     <tbody>
      {users.length > 0 ? (
       users.map((user) => (
        <tr key={user._id} className="users-row">
         <td className="users-cell">{user.lastName} {user.firstName}</td>
         <td className="users-cell">{user.team}</td>
         <td className="users-cell">{user.email}</td>
         <td className="users-cell">{user.phoneNumber}</td>
         <td className="users-cell">{user.role}</td>
         <td className="users-cell">
          <button className="users-action-button" onClick={() => {
           setSelectedUser(user)
           setEditUserForm(true);
          }}>
           Edit
          </button>
          <button className="users-action-button users-delete-button" onClick={() => handleShowDeleteModal(user)}>Delete</button>
         </td>
        </tr>
       ))
      ) : (
       <tr>
        <td colSpan={6} className="users-empty-cell">
         No users found
        </td>
       </tr>
      )}
     </tbody>
    </table>
   </div>

   {showDeleteModal && userToDelete && (
    <div className="users-modal-overlay">
     <div className="users-modal-container">
      <h3 className="users-modal-title">Confirm Delete</h3>
      <p className="users-modal-text">
       Are you sure you want to delete user <strong>{userToDelete.firstName} {userToDelete.lastName}</strong>?
       <br />
       This action cannot be undone.
      </p>
      <div className="users-modal-buttons">
       <button className="users-cancel-button" onClick={handleCancelDelete}>
        Cancel
       </button>
       <button className="users-confirm-delete-button" onClick={() => handleDeleteUser(userToDelete)}>
        Delete
       </button>
      </div>
     </div>
    </div>
   )}
  </>
 );
}