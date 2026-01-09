import { useEffect, useState } from "react";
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
import "./index.css";

export const Users = () => {
  const navigate = useNavigate();
  const currentUser = useSelector((state: RootState) => state.userData.user);
  const users = useSelector(
    (state: RootState) => state.loadedData.detail.users
  );
  const employees = useSelector(
    (state: RootState) => state.loadedData.detail.employees
  );
  const [showSignupForm, setShowSignupForm] = useState<boolean>(false);
  const [editUserForm, setEditUserForm] = useState<boolean>(false);
  const [selectedUser, setSelectedUser] = useState<Employee>();

  useEffect(() => {
    fetchDataToStores();
  }, [editUserForm, showSignupForm]);

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      setShowSignupForm(false);
      setEditUserForm(false);
    }
  };

  const defineUsersToShow = () => {
    if (currentUser?.role === "admin") {
      return users;
    } else if (currentUser?.role === "manager") {
      return employees.filter((employee: Employee) => employee.managerId === currentUser._id);
    }
    return [];
  }

  if (!currentUser) {
    return (
      <div className="users-access-denied">
        <h2>Authentication Required</h2>
        <p>You need to be logged in to view users.</p>
        <p>
          Please{" "}
          <a
            href="/signin"
            style={{
              color: "#1a1a2e",
              fontWeight: 600,
              textDecoration: "underline",
            }}
          >
            sign in
          </a>{" "}
          or{" "}
          <a
            href="/signup"
            style={{
              color: "#1a1a2e",
              fontWeight: 600,
              textDecoration: "underline",
            }}
          >
            sign up
          </a>{" "}
          to continue.
        </p>
      </div>
    );
  }

  if (currentUser.role !== "manager" && currentUser.role !== "admin") {
    return (
      <ManagerLayout>
        <div className="users-access-denied">
          <h2>Access Denied</h2>
          <p>You need to be a manager to access this page.</p>
          <button
            onClick={() => navigate("/dashboard/employee")}
            className="users-back-button"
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
      <div className="users-table-container">
        <div className="users-table-wrapper">
          <UsersTable
            users={defineUsersToShow()}
            setSelectedUser={setSelectedUser}
            setEditUserForm={setEditUserForm}
          />
        </div>
      </div>
      {showSignupForm && (
        <div className="users-overlay" onClick={handleOverlayClick}>
          <div className="users-modal-window">
            <Signup setShowSignupForm={setShowSignupForm} />
          </div>
        </div>
      )}

      {editUserForm && (
        <div className="users-overlay" onClick={handleOverlayClick}>
          <div className="users-modal-window">
            {selectedUser && (
              <EditUser user={selectedUser} setEditUserForm={setEditUserForm} />
            )}
          </div>
        </div>
      )}
    </ManagerLayout>
  );
};
