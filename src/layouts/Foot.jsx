import React from 'react';
import { FaFacebookF, FaTwitter, FaInstagram, FaHandHoldingHeart } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-50 dark:bg-gray-900 text-gray-700 dark:text-gray-300 border-t border-gray-100 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* === SECTION 1: Logo, Links & Social === */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          
          {/* 1. Logo & Brand (Heart Icon) */}
          <div className="flex items-center">
            <FaHandHoldingHeart className="h-6 w-6 text-green-600 mr-2" />
            <span className="text-lg font-semibold text-gray-900 dark:text-white">
              HealthyStart
            </span>
          </div>

          {/* 2. Menu Links */}
          <div className="flex space-x-6 text-sm font-medium">
            <a href="#" className="hover:text-green-600 transition duration-150">Recipes</a>
            <a href="#" className="hover:text-green-600 transition duration-150">Blog</a>
            <a href="#" className="hover:text-green-600 transition duration-150">About Us</a>
            <a href="#" className="hover:text-green-600 transition duration-150">Support</a>
          </div>

          {/* 3. Social Icons */}
          <div className="flex space-x-4">
            <a href="#" className="text-gray-400 hover:text-green-600 transition duration-150" aria-label="Facebook"><FaFacebookF className="w-5 h-5" /></a>
            <a href="#" className="text-gray-400 hover:text-green-600 transition duration-150" aria-label="Twitter"><FaTwitter className="w-5 h-5" /></a>
            <a href="#" className="text-gray-400 hover:text-green-600 transition duration-150" aria-label="Instagram"><FaInstagram className="w-5 h-5" /></a>
          </div>
        </div>

        {/* === SECTION 2: Copyright === */}
        <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
          <p className="text-center text-xs text-gray-500 dark:text-gray-400">
            &copy; {new Date().getFullYear()} HealthyStart. All rights reserved. Live well.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;