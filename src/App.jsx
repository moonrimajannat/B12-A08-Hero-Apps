import React from "react";
import { Routes, Route, Link, Outlet } from "react-router-dom";
import { ToastContainer } from "react-toastify"; 
import "react-toastify/dist/ReactToastify.css"; 

import Home from "./components/Home";
import Apps from "./components/Apps";
import Installation from "./components/Installation";

import "./App.css";
import "./index.css";

function App() {
  return (
    <>
      <nav className="bg-gradient-to-r from-purple-700 to-indigo-700 text-white py-4 px-6 flex justify-between items-center shadow">
        <h1 className="text-xl font-bold">Hero Apps</h1>
        <div className="flex gap-4">
          <Link to="/" className="hover:underline">
            Home
          </Link>
          <Link to="/apps" className="hover:underline">
            Apps
          </Link>
          <Link to="/installation" className="hover:underline">
            Installation
          </Link>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/apps" element={<Apps />} />
        <Route path="/installation" element={<Installation />} />
      </Routes>

      <Outlet />
      <ToastContainer position="top-center" autoClose={2000} />
    </>
  );
}

export default App;
