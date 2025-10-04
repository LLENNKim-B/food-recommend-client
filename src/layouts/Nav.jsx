import React from 'react';
import { useNavigate } from 'react-router-dom';

const Nav = () => {
    const navicator = useNavigate();
    return (
    <nav className="bg-amber-100 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center" onClick={()=>{
            navicator('/');
          }}>
            <img
              className="h-10 w-10 mr-2 rounded-full"
              src="https://via.placeholder.com/40" // ใส่ URL โลโก้ของคุณ
              alt="Logo"
            />
            <span className="text-xl font-bold text-amber-900">EarthBrand</span>
          </div>

          {/* Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            <a
              href="/"
              className="text-amber-900 hover:text-amber-700 px-3 py-2 rounded-md text-sm font-medium"
            >
              Home
            </a>
            <a
              href="#"
              className="text-amber-900 hover:text-amber-700 px-3 py-2 rounded-md text-sm font-medium"
            >
              About
            </a>
            <a
              href="/rating"
              className="text-amber-900 hover:text-amber-700 px-3 py-2 rounded-md text-sm font-medium"
            >
              Services
            </a>
            <a
              href="#"
              className="text-amber-900 hover:text-amber-700 px-3 py-2 rounded-md text-sm font-medium"
            >
              Contact
            </a>
          </div>

          {/* Buttons */}
          <div className="flex items-center space-x-4">
            <button className="bg-amber-300 text-amber-900 px-4 py-2 rounded-md hover:bg-amber-400 font-medium">
              Sign In
            </button>
            <button
            onClick={()=>{
                navicator('/register');
            }}
            className="bg-amber-700 text-amber-100 px-4 py-2 rounded-md hover:bg-amber-800 font-medium">
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Nav;
