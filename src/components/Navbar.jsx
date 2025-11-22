import React from 'react';
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className='w-full bg-gray-900 text-white px-10 py-4 flex items-center justify-between shadow-lg'>
      
      {/* Logo */}
      <h1 className='text-2xl font-bold tracking-wider'>Anmol School</h1>

      {/* Navigation Links */}
      <div className='flex space-x-8'>
        <Link 
          to="/" 
          className='hover:text-yellow-400 transition-colors duration-300'
        >
          Home
        </Link>
         <Link 
          to="/Registration" 
          className='hover:text-yellow-400 transition-colors duration-300'>
          Registration
        </Link>
       

        <Link 
          to="/Dashboard" 
          className='hover:text-yellow-400 transition-colors duration-300 scale=2 transform'>
          Dashboard
        </Link>

         <Link 
          to="/Login" 
          className='hover:text-yellow-400 transition-colors duration-300'>
          Login
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
