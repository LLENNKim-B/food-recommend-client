import React, { use, useState } from 'react';
import { TextField, Button, MenuItem, InputAdornment, Select, OutlinedInput } from '@mui/material';
// ลบการ import ที่มีปัญหา: DatePicker, AdapterDayjs, LocalizationProvider, dayjs
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const genders = [
    { value: 'male', label: 'Male' },
    { value: 'female', label: 'Female' },
    { value: 'other', label: 'Other' },
];
const target_diseases = [
    "diabetes", "hypertension", "gout", "obesity", "kidney",
    "dyslipidemia", "heart_disease", "celiac", "lactose_intolerance",
    "anemia", "hyperuricemia"
];
const dietOptions = [
    { value: 'veg', label: 'Vegetarian' },
    { value: 'non-veg', label: 'Non-Vegetarian' },
];

// ข้อมูลระดับกิจกรรมใหม่
const activityOptions = [
    { value: 'sedentary', label: 'Sedentary (แทบไม่ออกกำลังกาย)',id:1 },
    { value: 'light', label: 'Light (ออกกำลังกาย 1-3 วัน/สัปดาห์)',id:2 },
    { value: 'moderate', label: 'Moderate (ออกกำลังกาย 3-5 วัน/สัปดาห์)',id:3 },
    { value: 'active', label: 'Active (ออกกำลังกาย 6-7 วัน/สัปดาห์)' ,id:4},
    { value: 'very_active', label: 'Very Active (ออกกำลังกายหนักทุกวัน)' ,id:5 },
];


const Register = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        username: '',
        height: '',
        weight: '',
        gender: '',
        // เปลี่ยน birthdate เป็น string เพื่อรองรับ input type="date" (YYYY-MM-DD)
        birthdate: '', 
        disease: [],
        diet_type: '',
        activity_id: '', // เพิ่มฟิลด์ activity_id
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        // แปลง disease array เป็น string 'a,b'
        const diseaseStr = formData.disease.join(',');
        const activityLevelObj = activityOptions.find(option => option.value === formData.activity_id);
        const dataToSend = {
            ...formData,
            disease: diseaseStr,
            birthdate: formData.birthdate, // ใช้ค่าที่ได้จาก input โดยตรง
            weight:Number(formData.weight),
            height:Number(formData.height),
            activity_id: activityLevelObj.id, // เพิ่ม Activity Level ใน Payload
        };

        console.log('Payload to send:', dataToSend);

        try {
            // NOTE: การเรียก API ถูกจำลองเพื่อความเสถียรในสภาพแวดล้อมนี้
            const res = await axios.post(import.meta.env.VITE_API_URL + '/users/register', dataToSend);
            console.log('Registration attempt completed successfully (simulated).');
            if(res.status === 200){
              navigate('/login');
            }
        } catch (err) {
            console.error('Network error:', err);
        }

        // TODO: ส่ง API
    };


    const handleDiseaseChange = (event) => {
        const {
            target: { value },
        } = event;
        // value เป็น array จาก multi-select
        setFormData({ ...formData, disease: value });
    };

    return (
        // พื้นหลังธีมเขียวอ่อนที่สะอาดตา
        <div className="py-20 min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-white to-green-100">
            {/* Card Container ที่ใหญ่ขึ้นและมีเงาที่ดูดีขึ้น */}
            <div className="bg-white p-8 sm:p-12 rounded-3xl shadow-2xl w-full max-w-xl border-t-8 border-green-600">
                <h2 className="text-4xl font-extrabold text-green-800 mb-2 text-center">
                    Join Our Kitchen
                </h2>
                {/* ใช้ text-gray-700 เพื่อให้ดูชัดเจนขึ้นใน light mode */}
                <p className="text-gray-700 mb-8 text-center">
                    Tell us about yourself to get personalized recipes!
                </p>
                
                <form className="space-y-6 flex flex-col gap-4" onSubmit={handleSubmit}>
                    
                    {/* 1. Email & Password */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <TextField
                            label="Email"
                            name="email"
                            type="email"
                            fullWidth
                            value={formData.email}
                            onChange={handleChange}
                            required
                            variant="outlined"
                            // Custom styling for input focus color
                            sx={{ '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#16a34a' } }}
                        />
                        <TextField
                            label="Password"
                            name="password"
                            type="password"
                            fullWidth
                            value={formData.password}
                            onChange={handleChange}
                            required
                            variant="outlined"
                            sx={{ '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#16a34a' } }}
                        />
                    </div>
                    
                    {/* 2. Username */}
                    <TextField
                        label="Username"
                        name="username"
                        fullWidth
                        value={formData.username}
                        onChange={handleChange}
                        required
                        variant="outlined"
                        sx={{ '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#16a34a' } }}
                    />
                    
                    {/* 3. Height & Weight */}
                    <div className="grid grid-cols-2 gap-4">
                        <TextField
                            label="Height"
                            name="height"
                            type="number"
                            value={formData.height}
                            onChange={handleChange}
                            fullWidth
                            required
                            InputProps={{
                                endAdornment: <InputAdornment position="end">cm</InputAdornment>,
                            }}
                            sx={{ '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#16a34a' } }}
                        />
                        <TextField
                            label="Weight"
                            name="weight"
                            type="number"
                            value={formData.weight}
                            onChange={handleChange}
                            fullWidth
                            required
                            InputProps={{
                                endAdornment: <InputAdornment position="end">kg</InputAdornment>,
                            }}
                            sx={{ '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#16a34a' } }}
                        />
                    </div>

                    {/* 4. Gender & Diet Type */}
                    <div className="grid grid-cols-2 gap-4">
                        <TextField
                            select
                            label="Gender"
                            name="gender"
                            value={formData.gender}
                            onChange={handleChange}
                            fullWidth
                            required
                            sx={{ '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#16a34a' } }}
                        >
                            {genders.map((option) => (
                                <MenuItem key={option.value} value={option.value}>
                                    {option.label}
                                </MenuItem>
                            ))}
                        </TextField>
                        <TextField
                            select
                            label="Diet Type"
                            name="diet_type"
                            value={formData.diet_type}
                            onChange={handleChange}
                            fullWidth
                            required
                            sx={{ '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#16a34a' } }}
                        >
                            {dietOptions.map((option) => (
                                <MenuItem key={option.value} value={option.value}>
                                    {option.label}
                                </MenuItem>
                            ))}
                        </TextField>
                    </div>

                    {/* 5. Birthdate Input (TextField type="date") */}
                    <TextField
                        label="Birthdate"
                        name="birthdate"
                        type="date"
                        fullWidth
                        required
                        // ทำให้ Label อยู่ด้านบนเสมอเพื่อให้เข้ากับ input type="date"
                        InputLabelProps={{ shrink: true }} 
                        value={formData.birthdate}
                        onChange={handleChange} // ใช้ handleChange ปกติ
                        sx={{ '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#16a34a' } }}
                    />

                    {/* 6. Activity Level (ใหม่) */}
                    <TextField
                        select
                        label="Activity Level"
                        name="activity_id"
                        value={formData.activity_id}
                        onChange={handleChange}
                        fullWidth
                        required
                        sx={{ '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#16a34a' } }}
                    >
                        {activityOptions.map((option) => (
                            <MenuItem key={option.value} value={option.value}>
                                {option.label}
                            </MenuItem>
                        ))}
                    </TextField>


                    {/* 7. Multi-select Disease */}
                    <Select
                        multiple
                        displayEmpty
                        value={formData.disease}
                        onChange={handleDiseaseChange}
                        // ใช้ Input Adornment เพื่อให้ดูสอดคล้องกับ TextField
                        input={<OutlinedInput placeholder="Select Diseases (optional)" />}
                        fullWidth
                        renderValue={(selected) => {
                            if (selected.length === 0) {
                                return <em className="text-gray-400">Select any diseases (optional)</em>;
                            }
                            return selected.join(', ');
                        }}
                        // Custom styling for select box focus color
                        sx={{ 
                            '& .MuiOutlinedInput-notchedOutline': { borderColor: '#e5e7eb' },
                            '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#16a34a' },
                        }}
                    >
                        {target_diseases.map((disease) => (
                            <MenuItem 
                                key={disease} 
                                value={disease}
                                // Highlight selected items with a light green background
                                sx={{ '&.Mui-selected': { backgroundColor: 'rgba(5, 150, 105, 0.1)' } }}
                            >
                                {disease}
                            </MenuItem>
                        ))}
                    </Select>
                    
                    {/* 8. Register Button (Green Themed) */}
                    <Button
                        type="submit"
                        variant="contained"
                        fullWidth
                        sx={{
                            // Green-700 color scheme
                            backgroundColor: '#047857', 
                            '&:hover': { 
                                backgroundColor: '#059669', // Green-600
                                transform: 'scale(1.005)' 
                            },
                            py: 1.5,
                            mt: 4,
                            borderRadius: 3,
                            fontWeight: 700,
                            fontSize: '1.1rem',
                            // ปรับ shadow ให้เป็นสีเขียวน้อยลงเพื่อให้กลมกลืนกับ light mode
                            boxShadow: '0 10px 15px -3px rgba(4, 120, 87, 0.2), 0 4px 6px -2px rgba(4, 120, 87, 0.1)',
                            transition: 'all 0.2s'
                        }}
                    >
                        Register
                    </Button>
                </form>
                
                {/* Login Link */}
                <p className="text-center text-sm text-gray-700 mt-6">
                    Already have an account?{' '}
                    <span 
                        className="font-semibold cursor-pointer text-green-700 hover:text-green-900 transition duration-150"
                        // ในแอปจริงควรใช้ navigate()
                        onClick={() => console.log('Navigate to Login')}
                    >
                        Login
                    </span>
                </p>
            </div>
        </div>
    );
};

export default Register;
