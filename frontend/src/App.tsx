import React from "react";
import { Route, Routes } from "react-router-dom";
import "./App.css";
import { Signup } from "./pages/auth/Signup";
import { SignIn } from "./pages/auth/SignIn";

const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/signup" element={<Signup />} />
      <Route path="/" element={<SignIn />} />
    </Routes>
  );
};
export default App;
