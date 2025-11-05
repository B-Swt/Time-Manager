import React from "react";
import { Route, Routes } from "react-router-dom";
import "./App.css";
import { SignIn } from "./pages/auth/SignIn";
import { Signup } from "./pages/auth/Signup";
import { TimeClock } from "./pages/clock/TimeClock";
import { Users } from "./pages/Users/Users";

const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/signup" element={<Signup />} />
      <Route path="/users" element={<Users />} />
      <Route path="/time-clock" element={<TimeClock />} />
      <Route path="/" element={<SignIn />} />
    </Routes>
  );
};
export default App;
