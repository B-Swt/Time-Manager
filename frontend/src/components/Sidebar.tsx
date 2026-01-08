import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../store";
import { logoutUser } from "../store/slices/userDataSlice";
import { IconeDashboard } from "./icones/IconeDashboard";
import { IconeTeam } from "./icones/IconeTeam";
import { IconeEditUser } from "./icones/IconeEditUser";
import { IconeClock } from "./icones/IconeClock";
import { IconeLogout } from "./icones/IconeLogout";

interface SidebarProps {
  onCollapseChange?: (isCollapsed: boolean) => void;
  isOpen?: boolean;
  isMobile?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ onCollapseChange, isOpen = false, isMobile = false }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const currentUser = useSelector((state: RootState) => state.userData.user);
  const [isCollapsed, setIsCollapsed] = React.useState(false);

  const toggleCollapse = () => {
    if (isMobile) return;
    const newState = !isCollapsed;
    setIsCollapsed(newState);
    onCollapseChange?.(newState);
  };

  const handleLogout = () => {
    dispatch(logoutUser());
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    navigate("/signin");
  };

  const menuItems = [
    { path: "/dashboard/", icon: <IconeDashboard />, label: "Dashboard" },
    { path: "/teams/", icon: <IconeTeam />, label: "Teams", requiredRole: "manager", requiredRole2: "admin" },
    { path: "/users/", icon: <IconeEditUser />, label: "Users", requiredRole: "manager", requiredRole2: "admin" },
    { path: "/time-clock/", icon: <IconeClock />, label: "Clocks" },
  ];

  const getSidebarStyle = (): React.CSSProperties => {
    const baseStyle: React.CSSProperties = {
      ...styles.sidebar,
      width: isMobile ? "280px" : (isCollapsed ? "80px" : "260px"),
    };

    if (isMobile) {
      return {
        ...baseStyle,
        transform: isOpen ? "translateX(0)" : "translateX(-100%)",
      };
    }

    return baseStyle;
  };

  return (
    <aside style={getSidebarStyle()}>
      <div style={styles.sidebarHeader}>
        <div style={styles.headerTop}>
          <h2 style={{ ...styles.logo, display: (isCollapsed && !isMobile) ? "none" : "block" }}>Time Manager</h2>
          {!isMobile && (
            <button
              onClick={toggleCollapse}
              style={styles.toggleButton}
              title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              {isCollapsed ? "→" : "←"}
            </button>
          )}
        </div>
        {currentUser && (
          <div style={styles.userInfo}>
            <div style={styles.userAvatar}>
              {currentUser.firstName?.[0]}{currentUser.lastName?.[0]}
            </div>
            {(!isCollapsed || isMobile) && (
              <div style={styles.userDetails}>
                <p style={styles.userName}>
                  {currentUser.firstName} {currentUser.lastName}
                </p>
                <p style={styles.userRole}>{currentUser.role}</p>
              </div>
            )}
          </div>
        )}
      </div>

      <nav style={styles.nav}>
        {menuItems
          .filter((item) => (!item.requiredRole || currentUser?.role === item.requiredRole || currentUser?.role === item.requiredRole2))
          .map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                style={{
                  ...styles.navItem,
                  ...(isActive ? styles.navItemActive : {}),
                  justifyContent: (isCollapsed && !isMobile) ? "center" : "flex-start",
                }}
                title={(isCollapsed && !isMobile) ? item.label : undefined}
              >
                {item.icon}
                <span style={{ ...styles.navLabel, display: (isCollapsed && !isMobile) ? "none" : "block" }}>
                  {(isCollapsed && !isMobile) ? item.label[0] : item.label}
                </span>
              </button>
            );
          })}
      </nav>

      <div style={styles.sidebarFooter}>
        <button
          onClick={handleLogout}
          style={{
            ...styles.logoutButton,
            justifyContent: (isCollapsed && !isMobile) ? "center" : "flex-start",
            padding: (isCollapsed && !isMobile) ? "12px 8px" : "12px 20px",
          }}
          title={(isCollapsed && !isMobile) ? "Logout" : undefined}
        >
          <IconeLogout />
          <span style={{ ...styles.navLabel, display: (isCollapsed && !isMobile) ? "none" : "block" }}>
            {(isCollapsed && !isMobile) ? <IconeLogout /> : "Logout"}
          </span>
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
    transition: "width 0.3s ease-in-out",
  },
  sidebarHeader: {
    padding: "24px 20px",
    borderBottom: "1px solid #e0e0e0",
  },
  headerTop: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "24px",
  },
  logo: {
    fontSize: "20px",
    fontWeight: "700",
    margin: "0",
    color: "#1a1a2e",
    transition: "opacity 0.2s ease-in-out",
  },
  toggleButton: {
    backgroundColor: "transparent",
    border: "1px solid #e0e0e0",
    borderRadius: "6px",
    padding: "6px 10px",
    cursor: "pointer",
    fontSize: "16px",
    color: "#666",
    transition: "all 0.2s ease-in-out",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  userInfo: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    transition: "all 0.3s ease-in-out",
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
    transition: "opacity 0.2s ease-in-out",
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
    transition: "all 0.2s ease-in-out",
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
    transition: "opacity 0.2s ease-in-out",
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
    transition: "all 0.2s ease-in-out",
    width: "100%",
    height: "50px",
  },
  logoutInsideButton: {
    display: 'flex', 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 10
  },
  main: {
    flex: 1,
    marginLeft: "260px",
    padding: "0",
    minHeight: "100vh",
  },
};
