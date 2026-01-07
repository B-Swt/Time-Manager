import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import "./App.css";
import { Sidebar } from "./components/Sidebar";
import { SignIn } from "./pages/auth/SignIn";
import { Signup } from "./pages/auth/Signup";
import { TimeClock } from "./pages/clock/TimeClock";
import { Teams } from "./pages/Teams/Teams";
import { Users } from "./pages/Users/Users";
import Dashboard from "./pages/Dashboard/Dashboard";
import { checkAuth } from "./api/requests";
import type { RootState } from "./store/index";

const App: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [authChecked, setAuthChecked] = useState(false);
  
  const isAuthenticated = useSelector((state: RootState) => state.userData.isAuthenticated);

  const isAuthPage = location.pathname === "/signin" || location.pathname === "/signup" || location.pathname === "/";

  useEffect(() => {
    const initAuth = async () => {
      await checkAuth();
      setAuthChecked(true);
    };
    initAuth();
  }, [dispatch]);

  // Redirect to signin if not authenticated and trying to access protected routes
  useEffect(() => {
    if (authChecked && !isAuthenticated && !isAuthPage) {
      navigate("/signin");
    }
  }, [authChecked, isAuthenticated, isAuthPage, navigate]);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      if (!mobile) {
        setSidebarOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (isMobile) {
      setSidebarOpen(false);
    }
  }, [location.pathname, isMobile]);

  const toggleMobileSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const getMainContentStyle = (): React.CSSProperties => {
    if (isAuthPage) {
      return { marginLeft: 0 };
    }
    
    if (isMobile) {
      return { 
        marginLeft: 0,
        paddingTop: '60px',
        padding: '70px 16px 16px 16px',
        transition: 'none'
      };
    }

    return {
      marginLeft: sidebarCollapsed ? "80px" : "260px",
      transition: "margin-left 0.3s ease-in-out",
      padding: "20px"
    };
  };

  return (
    <div>
      {!isAuthPage && isMobile && (
        <button 
          className="mobile-menu-button"
          onClick={toggleMobileSidebar}
          style={{
            display: 'flex',
            position: 'fixed',
            top: '16px',
            left: '16px',
            zIndex: 1001,
            backgroundColor: '#1a1a2e',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            padding: '10px 14px',
            fontSize: '20px',
            cursor: 'pointer'
          }}
        >
          {sidebarOpen ? '✕' : '☰'}
        </button>
      )}
      
      {!isAuthPage && isMobile && sidebarOpen && (
        <div 
          className="sidebar-overlay visible"
          onClick={() => setSidebarOpen(false)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            zIndex: 999
          }}
        />
      )}
      
      {!isAuthPage && (
        <Sidebar 
          onCollapseChange={setSidebarCollapsed} 
          isOpen={sidebarOpen}
          isMobile={isMobile}
        />
      )}
      
      <div style={getMainContentStyle()}>
        <Routes>
          <Route path="/signup" element={<Signup />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/dashboard/" element={<Dashboard />} />
          <Route path="/users" element={<Users />} />
          <Route path="/teams" element={<Teams />} />
          <Route path="/time-clock" element={<TimeClock />} />
          <Route path="/" element={<SignIn />} />
          <Route path="/admin" element={<SignIn />} />
        </Routes>
      </div>
    </div>
  );
};
export default App;
