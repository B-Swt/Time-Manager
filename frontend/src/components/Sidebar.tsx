import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../store";
import { logoutUser } from "../store/slices/userDataSlice";

export const Sidebar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const currentUser = useSelector((state: RootState) => state.userData.currentUser);

  const handleLogout = () => {
    dispatch(logoutUser());
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    navigate("/signin");
  };

  const menuItems = [
    { path: "/dashboard/manager", label: "Dashboard" },
    { path: "/teams", label: "Teams", requiredRole: "manager" },
    { path: "/users", label: "Users", requiredRole: "manager" },
  ];

  return (
    <aside style={styles.sidebar}>
      <div style={styles.sidebarHeader}>
        <h2 style={styles.logo}>Time Manager</h2>
        {currentUser && (
          <div style={styles.userInfo}>
            <div style={styles.userAvatar}>
              {currentUser.firstName?.[0]}{currentUser.lastName?.[0]}
            </div>
            <div style={styles.userDetails}>
              <p style={styles.userName}>
                {currentUser.firstName} {currentUser.lastName}
              </p>
              <p style={styles.userRole}>{currentUser.role}</p>
            </div>
          </div>
        )}
      </div>

      <nav style={styles.nav}>
        {menuItems
          .filter((item) => !item.requiredRole || currentUser?.role === item.requiredRole)
          .map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                style={{
                  ...styles.navItem,
                  ...(isActive ? styles.navItemActive : {}),
                }}
              >
                <span style={styles.navLabel}>{item.label}</span>
              </button>
            );
          })}
      </nav>

      <div style={styles.sidebarFooter}>
        <button onClick={handleLogout} style={styles.logoutButton}>
          <span style={styles.navLabel}>Logout</span>
        </button>
      </div>
    </aside>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  sidebar: {
    width: "260px",
    backgroundColor: "#ffffff",
    color: "#333",
    display: "flex",
    flexDirection: "column",
    position: "fixed",
    height: "100vh",
    left: 0,
    top: 0,
    zIndex: 1000,
    borderRight: "1px solid #e0e0e0",
  },
  sidebarHeader: {
    padding: "24px 20px",
    borderBottom: "1px solid #e0e0e0",
  },
  logo: {
    fontSize: "20px",
    fontWeight: "700",
    margin: "0 0 24px 0",
    color: "#1a1a2e",
  },
  userInfo: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  userAvatar: {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    backgroundColor: "#000000",
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "14px",
    fontWeight: "600",
    textTransform: "uppercase",
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    margin: 0,
    fontSize: "14px",
    fontWeight: "600",
    color: "#1a1a2e",
  },
  userRole: {
    margin: "4px 0 0 0",
    fontSize: "12px",
    color: "#666",
    textTransform: "capitalize",
  },
  nav: {
    flex: 1,
    padding: "20px 0",
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },
  navItem: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "12px 20px",
    backgroundColor: "transparent",
    border: "none",
    color: "#666",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.2s",
    textAlign: "left",
    width: "100%",
  },
  navItemActive: {
    backgroundColor: "#f5f5f5",
    color: "#1a1a2e",
    borderLeft: "3px solid #1a1a2e",
  },
  navLabel: {
    fontSize: "14px",
  },
  sidebarFooter: {
    padding: "20px",
    borderTop: "1px solid #e0e0e0",
  },
  logoutButton: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "12px 20px",
    backgroundColor: "transparent",
    border: "1px solid #e0e0e0",
    borderRadius: "8px",
    color: "#666",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.2s",
    width: "100%",
  },
  main: {
    flex: 1,
    marginLeft: "260px",
    padding: "0",
    minHeight: "100vh",
  },
};
