import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
// ✅ ใช้ Icon จาก react-icons: FaBars, FaTimes, GiHealthNormal
import { FaBars, FaTimes } from 'react-icons/fa';
import { GiHealthNormal } from 'react-icons/gi'; 

const Nav = () => {
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false); 

    const NavItem = ({ to, children }) => (
        <a
            href={to}
            className="text-gray-600 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 px-3 py-2 rounded-md text-sm font-medium transition duration-150"
        >
            {children}
        </a>
    );

    return (
        <nav className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">

                    {/* 1. Logo & Brand (Health Icon) */}
                    <div
                        className="flex items-center space-x-2 cursor-pointer"
                        onClick={() => navigate('/')}
                    >
                        <GiHealthNormal className="h-7 w-7 text-green-600" />
                        <span className="text-xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                            HealthyStart
                        </span>
                    </div>

                    {/* 2. Menu Links (Desktop) */}
                    <div className="hidden md:flex space-x-1 items-center">
                        <NavItem to="/">Home</NavItem>
                        <NavItem to="/food-recommend">
                          Food Recommend
                        </NavItem>
                        {/* <NavItem to="/meal-plans">Meal Plans</NavItem>
                        <NavItem to="/contact">Contact</NavItem> */}
                    </div>

                    {/* 3. Auth Buttons (Pill Style) */}
                    {
                      sessionStorage.getItem('token') ? <>
                      <button
                            onClick={() => {
                              sessionStorage.removeItem('token');
                              navigate('/');
                            }}
                            className="cursor-pointer text-red-600 border border-red-600 px-4 py-2 rounded-full hover:bg-green-50 focus:ring-2 focus:ring-green-300 font-semibold transition duration-200 dark:hover:bg-gray-700"
                        >
                            Log Out
                        </button>
                      </>:(
                        <div className="hidden md:flex items-center space-x-3">
                        <button
                            onClick={() => navigate('/login')}
                            className="cursor-pointer text-green-600 border border-green-600 px-4 py-2 rounded-full hover:bg-green-50 focus:ring-2 focus:ring-green-300 font-semibold transition duration-200 dark:hover:bg-gray-700"
                        >
                            Log In
                        </button>
                        <button
                            onClick={() => navigate('/register')}
                            className="cursor-pointer bg-green-600 text-white px-4 py-2 rounded-full shadow-md hover:bg-green-700 font-semibold transition duration-200 transform hover:scale-105 active:scale-95 focus:ring-2 focus:ring-green-400"
                        >
                            Join Now
                        </button>
                    </div>
                      )
                    }

                    {/* 4. Hamburger Button (Mobile) */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-green-500"
                        >
                            <span className="sr-only">Open main menu</span>
                            {isOpen ? (
                                <FaTimes className="block h-6 w-6" aria-hidden="true" />
                            ) : (
                                <FaBars className="block h-6 w-6" aria-hidden="true" />
                            )}
                        </button>
                    </div>

                </div>
            </div>

            {/* 5. Mobile Menu (Dropdown) */}
            <div className={`md:hidden ${isOpen ? 'block' : 'hidden'}`}>
                <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-gray-50 dark:bg-gray-700">
                    <a href="/" className="block text-gray-700 dark:text-gray-300 hover:bg-green-500 hover:text-white px-3 py-2 rounded-md text-base font-medium">Home</a>
                    <a href="/recipes" className="block text-gray-700 dark:text-gray-300 hover:bg-green-500 hover:text-white px-3 py-2 rounded-md text-base font-medium">Recipes</a>
                    <a href="/meal-plans" className="block text-gray-700 dark:text-gray-300 hover:bg-green-500 hover:text-white px-3 py-2 rounded-md text-base font-medium">Meal Plans</a>
                    <a href="/contact" className="block text-gray-700 dark:text-gray-300 hover:bg-green-500 hover:text-white px-3 py-2 rounded-md text-base font-medium">Contact</a>
                    
                    <div className="pt-4 border-t border-gray-200 dark:border-gray-600 space-y-2">
                         <button onClick={() => navigate('/login')} className="w-full text-green-600 border border-green-600 px-4 py-2 rounded-full font-semibold transition duration-200">Log In</button>
                         <button onClick={() => navigate('/register')} className="w-full bg-green-600 text-white px-4 py-2 rounded-full font-semibold shadow-md hover:bg-green-700 transition duration-200">Join Now</button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Nav;