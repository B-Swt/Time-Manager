import React from "react";
import { Route, Routes } from "react-router-dom";
import "./App.css";
import { Signup } from "./src/pages/Signup";
import { SignIn } from "./pages/SignIn";

const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/signup" element={<Signup />} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="/" element={<SignIn />} />
    </Routes>
  );
};
export default App;
