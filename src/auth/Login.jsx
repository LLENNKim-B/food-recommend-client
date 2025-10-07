import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; // เพิ่ม useNavigate สำหรับการนำทาง

// --- Inline SVG Icons เพื่อให้โค้ดเสถียร (แทน Heroicons/react-icons) ---

// 1. Icon ใบไม้ (ใช้แทน FireIcon/Theme Icon)
const LeafIcon = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.97 1.834a.75.75 0 00-1.94 0L.572 13.918a1.5 1.5 0 00.572 2.052l10.975 6.329a1.5 1.5 0 001.459 0l10.975-6.33a1.5 1.5 0 00.572-2.05L12.97 1.833z" />
        <path fillRule="evenodd" d="M12 21.75a.75.75 0 01-.75-.75V2.5a.75.75 0 011.5 0v18.5a.75.75 0 01-.75.75z" clipRule="evenodd" />
    </svg>
);

// 2. Icon ซองจดหมาย (EnvelopeIcon)
const EnvelopeIcon = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.58 4.93a3 3 0 01-2.84 0L1.5 8.67z" />
        <path d="M22.5 6.47a3 3 0 00-3-3h-15a3 3 0 00-3 3l10.37 5.96a2 2 0 001.8 0L22.5 6.47z" />
    </svg>
);

// 3. Icon ล็อค (LockClosedIcon)
const LockClosedIcon = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path fillRule="evenodd" d="M12 1.5a5.25 5.25 0 00-5.25 5.25v3a.75.75 0 001.5 0V6.75a3.75 3.75 0 117.5 0v3a.75.75 0 001.5 0v-3A5.25 5.25 0 0012 1.5z" clipRule="evenodd" />
        <path fillRule="evenodd" d="M12 11.25a.75.75 0 01.75.75v5.25a.75.75 0 01-1.5 0v-5.25a.75.75 0 01.75-.75z" clipRule="evenodd" />
        <path d="M16.5 10.5a.75.75 0 00-1.5 0v5.25a.75.75 0 001.5 0v-5.25z" />
        <path fillRule="evenodd" d="M12 12.75a.75.75 0 01.75-.75h2.25a.75.75 0 010 1.5h-2.25a.75.75 0 01-.75-.75z" clipRule="evenodd" />
    </svg>
);

const Login = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async(e) => {
        e.preventDefault();
        console.log('Logging in to Foodie App with:', { email, password });
        const res = await axios.post(import.meta.env.VITE_API_URL + '/users/login', { email, password });
            if(res.status === 200){
              sessionStorage.setItem('token', res.data.token);
              navigate('/');
            }
        try {
            // ในสภาพแวดล้อมนี้: จำลองการเรียก API
            console.log('Login attempt completed successfully (simulated).');
        } catch (err) {
            console.error('Login Error:', err);
        }
    };

    return (
        // Container หลัก: พื้นหลังสีเขียวอ่อน (Pale Green)
        <div className="flex bg-green-50 dark:bg-gray-900 min-h-screen">

            {/* 🌿 ส่วนซ้าย: ภาพพื้นหลังอาหาร (Split Screen สำหรับจอใหญ่) */}
            <div className="hidden lg:flex w-1/2 items-center justify-center relative overflow-hidden">
                
                <div 
                    className="absolute inset-0 bg-cover bg-center" 
                    style={{ 
                        // ใช้ URL ภาพอาหารที่ user ให้มา แต่เน้นสีเขียวเพื่อเข้าธีม
                        backgroundImage: "url('https://images.unsplash.com/photo-1546069901-ba9599a7e63c?fit=crop&w=1400&q=80')", 
                    }}
                ></div>
                
                {/* Overlay สีเขียวกึ่งโปร่งใส เพื่อให้ข้อความเด่น */}
                <div className="absolute inset-0 bg-green-900 opacity-60"></div>

                <div className="text-center text-white z-10 p-4">
                    {/* ใช้ Leaf Icon แทน FireIcon และใช้สีเขียวอ่อน */}
                    <LeafIcon className="w-20 h-20 mx-auto mb-4 text-green-300" /> 
                    <h1 className="text-5xl font-extrabold mb-4 drop-shadow-lg">
                        Food Recommendation
                    </h1>
                    <p className="text-lg opacity-90 font-medium">
                        Login to get personalized food recommendations and exclusive recipes.
                    </p>
                </div>
            </div>

            {/* 📝 ส่วนขวา: Form Login Card (อยู่ตรงกลางเสมอ) */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-4 sm:p-12">
                <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 sm:p-10 border-t-4 border-green-600">
                    
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 text-center">
                        Welcome, Foodie!
                    </h2>
                    <p className="text-gray-500 dark:text-gray-400 mb-8 text-center">
                        Savour your favourite dishes.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        
                        {/* 1. Email Input */}
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                Email Address
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    {/* เปลี่ยน Icon Color เป็นสีเขียว */}
                                    <EnvelopeIcon className="h-5 w-5 text-green-400" /> 
                                </div>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 dark:bg-gray-700 dark:text-white transition duration-150"
                                    placeholder="name@tastyapp.com"
                                />
                            </div>
                        </div>

                        {/* 2. Password Input */}
                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                Password
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    {/* เปลี่ยน Icon Color เป็นสีเขียว */}
                                    <LockClosedIcon className="h-5 w-5 text-green-400" /> 
                                </div>
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 dark:bg-gray-700 dark:text-white transition duration-150"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        {/* 3. Remember Me / Forgot Password */}
                        {/* <div className="flex items-center justify-between pt-2">
                            <div className="flex items-center">
                                <input
                                    id="remember-me"
                                    name="remember-me"
                                    type="checkbox"
                                    // เปลี่ยน Checkbox เป็นสีเขียว
                                    className="h-4 w-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
                                />
                                <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900 dark:text-gray-300">
                                    Remember me
                                </label>
                            </div>

                            <a href="#" 
                                // เปลี่ยน Link เป็นสีเขียว
                                className="text-sm font-medium text-green-600 hover:text-green-500 dark:hover:text-green-400 transition duration-150"
                            >
                                Forgot password?
                            </a>
                        </div> */}

                        {/* 4. Login Button */}
                        <div>
                            <button
                                type="submit"
                                // เปลี่ยนปุ่มเป็นสีเขียว
                                className="w-full flex justify-center py-3 px-4 rounded-xl shadow-lg text-lg font-semibold text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition duration-200 transform hover:scale-[1.01] active:scale-95"
                            >
                                Let's Eat!
                            </button>
                        </div>
                    </form>

                    {/* 5. Sign Up Link */}
                    <p className="mt-8 text-center text-sm text-gray-600 dark:text-gray-400">
                        New to our kitchen?{' '}
                        <a href="/register" 
                            // เปลี่ยน Link เป็นสีเขียว
                            className="font-medium text-green-600 hover:text-green-500 dark:hover:text-green-400"
                        >
                            Sign Up for Free
                        </a>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
