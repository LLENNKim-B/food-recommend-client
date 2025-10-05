import React, { useState } from 'react';
import { TextField, Button, MenuItem, InputAdornment, Select, OutlinedInput } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import dayjs from 'dayjs';
import axios from 'axios';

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


const Register = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    username: '',
    height: '',
    weight: '',
    gender: '',
    birthdate: null,
    disease: [],
    diet_type: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    // แปลง disease array เป็น string 'a,b'
    const diseaseStr = formData.disease.join(',');

    // แปลง birthdate เป็น 'YYYY-MM-DD HH:mm:ss.000'
    const birthdateStr = formData.birthdate
      ? formData.birthdate.format('YYYY-MM-DD HH:mm:ss.SSS')
      : null;

    const dataToSend = {
      ...formData,
      disease: diseaseStr,
      birthdate: birthdateStr,
      weight:Number(formData.weight),
      height:Number(formData.height)
    };

    console.log('Payload to send:', dataToSend);

    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/users/register`, dataToSend);

      if (res.status !== 200) {
        console.error('Error:', data);
        alert(`Registration failed: ${data.detail || 'Unknown error'}`);
      } else {
        console.log('Success:', data);
        alert('Registration successful!');
        // TODO: redirect to login page
      }
    } catch (err) {
      console.error('Network error:', err);
      alert('Network error, please try again.');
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
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-amber-100 to-amber-200">
      <div className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-lg">
        <h2 className="text-3xl font-bold text-amber-800 mb-6 text-center">Create Account</h2>
        <form className="space-y-5 flex flex-col gap-4" onSubmit={handleSubmit}>
          <TextField
            label="Email"
            name="email"
            type="email"
            fullWidth
            value={formData.email}
            onChange={handleChange}
            required
            variant="outlined"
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
          />
          <TextField
            label="Username"
            name="username"
            fullWidth
            value={formData.username}
            onChange={handleChange}
            required
            variant="outlined"
          />
          <div className="flex gap-3">
            <TextField
              label="Height"
              name="height"
              type="number"
              value={formData.height}
              onChange={handleChange}
              fullWidth
              InputProps={{
                endAdornment: <InputAdornment position="end">cm</InputAdornment>,
              }}
              required
            />
            <TextField
              label="Weight"
              name="weight"
              type="number"
              value={formData.weight}
              onChange={handleChange}
              fullWidth
              InputProps={{
                endAdornment: <InputAdornment position="end">kg</InputAdornment>,
              }}
              required
            />
          </div>
          <TextField
            select
            label="Gender"
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            fullWidth
            required
          >
            <MenuItem value="male">Male</MenuItem>
            <MenuItem value="female">Female</MenuItem>
            <MenuItem value="other">Other</MenuItem>
          </TextField>
          <TextField
            select
            label="Diet Type"
            name="diet_type"
            value={formData.diet_type}
            onChange={handleChange}
            fullWidth
            required
          >
            {dietOptions.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>


          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
              label="Birthdate"
              value={formData.birthdate}
              onChange={(newValue) => setFormData({ ...formData, birthdate: newValue })}
              slotProps={{
                textField: { fullWidth: true, required: true },
              }}
            />
          </LocalizationProvider>


          {/* Multi-select Disease */}
          <Select
            multiple
            displayEmpty
            value={formData.disease}
            onChange={handleDiseaseChange}
            input={<OutlinedInput placeholder="Select Diseases" />}
            fullWidth
            renderValue={(selected) => {
              if (selected.length === 0) {
                return <em>Select Diseases</em>;
              }
              return selected.join(', ');
            }}
          >
            {target_diseases.map((disease) => (
              <MenuItem key={disease} value={disease}>
                {disease}
              </MenuItem>
            ))}
          </Select>
          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{
              backgroundColor: '#c084fc',
              '&:hover': { backgroundColor: '#a855f7' },
              py: 1.5,
              mt: 2,
              borderRadius: 3,
              fontWeight: 600,
              fontSize: '1rem'
            }}
          >
            Register
          </Button>
        </form>
        <p className="text-center text-sm text-amber-700 mt-6">
          Already have an account?{' '}
          <span className="font-semibold cursor-pointer hover:text-amber-900">Login</span>
        </p>
      </div>
    </div>
  );
};

export default Register;
