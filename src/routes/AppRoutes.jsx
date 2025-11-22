import React from 'react';
import { Routes, Route } from "react-router-dom";
import Login from "../pages/Login";
import Home from '../pages/home';
import Dashboard from "../pages/Dashboard";
import Navbar from '../components/Navbar'; 
import Registration from '../pages/Registration';

const AppRoutes = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path='/Registration' element={<Registration />} />
        <Route path='/Login' element={<Login />} />
        <Route path='/' element={<Home />} />
        <Route path='/Dashboard' element={<Dashboard />} />
      </Routes>
    </>
  )
}

export default AppRoutes;
