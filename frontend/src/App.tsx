import React from "react";
import { Route, Routes } from "react-router-dom";
import "./App.css";
import { Signup } from "./src/pages/Signup";

const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/signup" element={<Signup />} />
    </Routes>
  );
};
export default App;
