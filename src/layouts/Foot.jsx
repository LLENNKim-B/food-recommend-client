import React from 'react';
import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';

const Foot = () => {
  return (
    <footer className="bg-amber-100 text-amber-900 mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start">
          {/* Logo & Brand */}
          <div className="flex items-center mb-6 md:mb-0">
            <img
              className="h-10 w-10 mr-2 rounded-full"
              src="https://via.placeholder.com/40" // ใส่โลโก้จริงของคุณ
              alt="Logo"
            />
            <span className="text-xl font-bold">EarthBrand</span>
          </div>

          {/* Menu Links */}
          <div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-6 mb-6 md:mb-0">
            <a href="#" className="hover:text-amber-700">Home</a>
            <a href="#" className="hover:text-amber-700">About</a>
            <a href="#" className="hover:text-amber-700">Services</a>
            <a href="#" className="hover:text-amber-700">Contact</a>
          </div>

          {/* Social Icons */}
          <div className="flex space-x-4">
            <a href="#" className="hover:text-amber-700"><FaFacebookF /></a>
            <a href="#" className="hover:text-amber-700"><FaTwitter /></a>
            <a href="#" className="hover:text-amber-700"><FaInstagram /></a>
          </div>
        </div>

        {/* Bottom text */}
        <div className="mt-8 text-center text-sm text-amber-800">
          &copy; {new Date().getFullYear()} EarthBrand. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Foot;
