import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { Route, Routes } from "react-router-dom";
import "./App.css";
import { Sidebar } from "./components/Sidebar";
import { SignIn } from "./pages/auth/SignIn";
import { Signup } from "./pages/auth/Signup";
import { TimeClock } from "./pages/clock/TimeClock";
import { Teams } from "./pages/Teams/Teams";
import { Users } from "./pages/Users/Users";
import { loginUser } from "./store/slices/userDataSlice";
import Dashboard from "./pages/Dashboard/Dashboard";

const App: React.FC = () => {
  const dispatch = useDispatch();
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token") || sessionStorage.getItem("token");
    const userStr = localStorage.getItem("user") || sessionStorage.getItem("user");

    if (token && userStr) {
      try {
        const user = JSON.parse(userStr);
        dispatch(loginUser({ user, token }));
      } catch (error) {
        console.error("Failed to restore user:", error);
      }
    }
  }, [dispatch]);

  return (
    <div>
      <Sidebar onCollapseChange={setSidebarCollapsed} />
      <div style={{ marginLeft: sidebarCollapsed ? "80px" : "260px", transition: "margin-left 0.3s ease-in-out" }}>
        <Routes>
          <Route path="/signup" element={<Signup />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/dashboard/" element={<Dashboard />} />
          <Route path="/users" element={<Users />} />
          <Route path="/teams" element={<Teams />} />
          <Route path="/time-clock" element={<TimeClock />} />
          <Route path="/" element={<SignIn />} />
        </Routes>
      </div>
    </div>
  );
};
export default App;
