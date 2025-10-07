import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Nav from './layouts/Nav';
import Foot from './layouts/Foot';
import Home from './modules/Home';
import Rating from './modules/Rating';
import Register from './auth/Register';
import Login from './auth/Login';
import AuthContainer from './layouts/AuthContainer';
import Predict from './modules/Predict';

const App = () => {
  return (
      <div className="flex flex-col min-h-screen">
        {/* Navbar */}
        <Nav />

        {/* Main Content */}
        <div className="flex-grow font-bold">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/rating" element={<Rating />} />
            <Route path="/register" element={<Register/>}/>
            <Route path="/login" element={<Login/>}/>
            {/* ตัวอย่างหน้าเพิ่มเติม */}
            <Route path="/food-recommend" element={
              <AuthContainer>
                <Predict/>
              </AuthContainer>
            }/>
          </Routes>
        </div>

        {/* Footer */}
        <Foot />
      </div>
  );
};

export default App;
