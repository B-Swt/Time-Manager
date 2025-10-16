import React from "react";
import { Route, Routes } from "react-router-dom";
import "./App.css";
import { Signup } from "./pages/auth/Signup";

const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Signup />} />
    </Routes>
  );
};
export default App;
