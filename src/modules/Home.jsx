// Home.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@mui/material';
// import healthyFoodImg from './assets/healthy-food.jpg'; // ใส่ path รูปอาหารสุขภาพของคุณ

const Home = () => {
  return (
    <div className="bg-amber-50 min-h-screen text-amber-900">
      {/* Hero Section */}
      <section className="relative flex flex-col md:flex-row items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Text */}
        <motion.div
          className="md:w-1/2"
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            ดูแลสุขภาพของคุณด้วยอาหารที่เหมาะสม
          </h1>
          <p className="text-lg mb-6">
            ระบบแนะนำอาหารของเราช่วยคุณเลือกเมนูที่ดีต่อสุขภาพ
            ตามเป้าหมายและความชอบของคุณ
          </p>
          <Button
            variant="contained"
            color="warning"
            className="capitalize"
          >
            เริ่มต้นเลย
          </Button>
        </motion.div>

        {/* Image */}
        <motion.div
          className="md:w-1/2 mt-8 md:mt-0 flex justify-center"
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <img
            src={"/foodgood.jpg"} // เปลี่ยนเป็น path รูปภาพของคุณ
            alt="Healthy Food"
            className="rounded-lg shadow-lg w-full max-w-md"
          />
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">
          ฟีเจอร์ของเรา
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            className="bg-amber-100 rounded-lg p-6 shadow-lg text-center hover:scale-105 transition-transform"
            whileHover={{ scale: 1.05 }}
          >
            <h3 className="text-xl font-semibold mb-2">แนะนำเมนู</h3>
            <p>เลือกรายการอาหารตามเป้าหมายสุขภาพของคุณได้ง่าย ๆ</p>
          </motion.div>

          <motion.div
            className="bg-amber-100 rounded-lg p-6 shadow-lg text-center hover:scale-105 transition-transform"
            whileHover={{ scale: 1.05 }}
          >
            <h3 className="text-xl font-semibold mb-2">วิเคราะห์โภชนาการ</h3>
            <p>ดูข้อมูลโภชนาการครบถ้วน ช่วยคุณวางแผนอาหารได้ดีขึ้น</p>
          </motion.div>

          <motion.div
            className="bg-amber-100 rounded-lg p-6 shadow-lg text-center hover:scale-105 transition-transform"
            whileHover={{ scale: 1.05 }}
          >
            <h3 className="text-xl font-semibold mb-2">ติดตามสุขภาพ</h3>
            <p>บันทึกอาหารและประเมินสุขภาพของคุณได้ทุกวัน</p>
          </motion.div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-amber-200 py-16">
        <motion.div
          className="max-w-3xl mx-auto text-center"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-3xl font-bold mb-4">เริ่มต้นดูแลสุขภาพวันนี้</h2>
          <p className="mb-6">
            เข้าสู่ระบบแล้วรับคำแนะนำอาหารที่เหมาะกับคุณ
          </p>
          <Button variant="contained" color="warning">
            สมัครใช้งาน
          </Button>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
