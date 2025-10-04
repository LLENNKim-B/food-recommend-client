import React, { useState } from 'react'

const CoreHome = () => {
  const [height, setHeight] = useState('')
  const [weight, setWeight] = useState('')
  const [age, setAge] = useState('')
  const [gender, setGender] = useState('male')
  const [activity, setActivity] = useState('moderate')
  const [diet, setDiet] = useState('')
  const [goal, setGoal] = useState('maintain')
  const [foodLikes, setFoodLikes] = useState('')
  const [mood, setMood] = useState('normal')
  const [bmi, setBmi] = useState(null)
  const [bmr, setBmr] = useState(null)

  const calculate = (e) => {
    e.preventDefault()
    if (height && weight && age) {
      const hMeter = height / 100
      const bmiValue = (weight / (hMeter * hMeter)).toFixed(1)

      let bmrValue = 0
      if (gender === 'male') {
        bmrValue = 10 * weight + 6.25 * height - 5 * age + 5
      } else {
        bmrValue = 10 * weight + 6.25 * height - 5 * age - 161
      }

      setBmi(bmiValue)
      setBmr(Math.round(bmrValue))

      const payload = {
        height: Number(height),
        weight: Number(weight),
        age: Number(age),
        gender,
        activity,
        diet: diet.split(',').map(d => d.trim()),
        goal,
        food_likes: foodLikes.split(',').map(f => f.trim()),
        bmi: Number(bmiValue),
        bmr: Math.round(bmrValue)
      }

      console.log("ข้อมูลที่จะส่งไป Backend:", payload)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-pink-50 to-green-50 flex items-center justify-center p-2 sm:p-4">
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl p-4 sm:p-8 border border-gray-100">
        <h1 className="text-3xl font-extrabold text-blue-700 mb-8 text-center tracking-tight">
          แนะนำเมนูอาหาร TEST_Input

        </h1>
        <form onSubmit={calculate} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">อารมณ์ตอนนี้</label>
              <select
                value={mood}
                onChange={(e) => setMood(e.target.value)}
                className="w-full border border-gray-300 rounded-xl p-2 focus:ring-2 focus:ring-pink-400 focus:outline-none bg-gray-50"
              >
                <option value="happy">😊 มีความสุข</option>
                <option value="normal">😐 ปกติ</option>
                <option value="stressed">😣 เครียด</option>
                <option value="tired">😴 เหนื่อยล้า</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">ส่วนสูง (cm)</label>
              <input
                type="number"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className="w-full border border-gray-300 rounded-xl p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none bg-gray-50"
                placeholder="เช่น 181"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">น้ำหนัก (kg)</label>
              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full border border-gray-300 rounded-xl p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none bg-gray-50"
                placeholder="เช่น 73"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700">อายุ (ปี)</label>
            <input
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="w-full border border-gray-300 rounded-xl p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none bg-gray-50"
              placeholder="เช่น 25"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">เพศ</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="w-full border border-gray-300 rounded-xl p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none bg-gray-50"
              >
                <option value="male">ชาย</option>
                <option value="female">หญิง</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">ระดับกิจกรรม</label>
              <select
                value={activity}
                onChange={(e) => setActivity(e.target.value)}
                className="w-full border border-gray-300 rounded-xl p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none bg-gray-50"
              >
                <option value="low">Low</option>
                <option value="moderate">Moderate</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700">อาหารที่ชอบ (คั่นด้วย ,)</label>
            <input
              type="text"
              value={foodLikes}
              onChange={(e) => setFoodLikes(e.target.value)}
              className="w-full border border-gray-300 rounded-xl p-2 focus:ring-2 focus:ring-green-400 focus:outline-none bg-gray-50"
              placeholder="เช่น ข้าวผัด, อกไก่, สลัดผัก"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700">ข้อจำกัดอาหาร (คั่นด้วย ,)</label>
            <input
              type="text"
              value={diet}
              onChange={(e) => setDiet(e.target.value)}
              className="w-full border border-gray-300 rounded-xl p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none bg-gray-50"
              placeholder="เช่น มังสวิรัติ, Low-carb"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700">เป้าหมายสุขภาพ</label>
            <select
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="w-full border border-gray-300 rounded-xl p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none bg-gray-50"
            >
              <option value="lose">ลดน้ำหนัก</option>
              <option value="maintain">รักษาน้ำหนัก</option>
              <option value="gain">เพิ่มกล้ามเนื้อ</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 via-pink-400 to-green-400 hover:from-blue-600 hover:via-pink-500 hover:to-green-500 text-white font-bold py-3 rounded-xl shadow-lg transition"
          >
            คำนวณ
          </button>
        </form>

        {bmi && bmr && (
          <div className="mt-8 p-6 bg-gradient-to-r from-blue-100 via-pink-100 to-green-100 rounded-2xl shadow-inner text-center">
            <p className="text-xl text-blue-700 font-bold mb-2"><strong>BMI:</strong> {bmi}</p>
            <p className="text-xl text-green-700 font-bold"><strong>BMR:</strong> {bmr} kcal/day</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default CoreHome
