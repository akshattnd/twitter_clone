import { useState } from "react";
import { Routes, Route } from "react-router";
import "./App.css";
import HomePage from "./pages/home/HomePage";

function App() {
  return (
    <div className="flex max-w-6xl mx-auto">
      <Routes>
        <Route path="/" element={<HomePage />}></Route>// home page
        <Route path='/signup' element={<></>}></Route>
      </Routes>
    </div>
  );
}

export default App;
