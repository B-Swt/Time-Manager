import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { Route, Routes } from "react-router-dom";
import "./App.css";
import { Sidebar } from "./components/Sidebar";
import { SignIn } from "./pages/auth/SignIn";
import { Signup } from "./pages/auth/Signup";
import { TimeClock } from "./pages/clock/TimeClock";
import { ManagerDashboard } from "./pages/Dashboard/ManagerDashboard";
import { Teams } from "./pages/Teams/Teams";
import { Users } from "./pages/Users/Users";
import { loginUser } from "./store/slices/userDataSlice";

const App: React.FC = () => {
  const dispatch = useDispatch();

  // Restore user from localStorage/sessionStorage on app load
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
    <>
      <Sidebar />
      <Routes>
        <Route path="/signup" element={<Signup />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/dashboard/manager" element={<ManagerDashboard />} />
        <Route path="/users" element={<Users />} />
        <Route path="/teams" element={<Teams />} />
        <Route path="/time-clock" element={<TimeClock />} />
        <Route path="/" element={<SignIn />} />
      </Routes>
    </>
  );
};
export default App;
