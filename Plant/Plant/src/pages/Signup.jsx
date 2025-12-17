import React, { useState, useEffect } from 'react';
import SignUpComponent from '../components/Signup';
import Preferences from '../components/Preferences';
import axios from 'axios';
import { Navigate, useNavigate } from 'react-router-dom';


const Signup = () => {
  const [showPreferences, setPreferences] = useState(false);
  const togglePreferences = () => {
    setPreferences((prev) => !prev);
  }
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '', 
    password: '',
    role: '',
    location: '', 
    soilType: '', 
    climate: '', 
    experience: '', 
    sunlightAvailbility: '', 
    preferredPlantType: [],
  })
  const handleChange = (e) => {
    const { id, value, name, type, checked } = e.target;

    if(type == 'radio') {
      setFormData((prevData) => ({
        ...prevData,
        [name]: value
      }))
      return
    }

    if (type === 'checkbox') {
      setFormData((prevData) => ({
        ...prevData,
        preferredPlantType: checked
          ? [...prevData.preferredPlantType, id] 
          : prevData.preferredPlantType.filter((plant) => plant !== id), 
     }));
      return;
    }
    setFormData((prevData) => ({
      ...prevData,
      [id]: value
    }))
    
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
console.log(formData);

    try {
      const response = await axios.post('http://localhost:8080/auth/signup', formData);

      console.log('Form submitted successfully:', response.data);
      navigate('/login');
    } catch (error) {
      console.error('Error during form submission:', error);
      alert('Error during signup. Please try again.');
    }
  };

useEffect(() => {
  console.log("Updated FormData:", formData);
}, [formData]);

  
  return (
    <>
      {showPreferences ? <Preferences  togglePreferences={togglePreferences} handleChange={handleChange} formData={formData} handleSubmit={handleSubmit}/> : <SignUpComponent togglePreferences={togglePreferences} handleChange={handleChange} formData={formData}/>}
    </>
  );
};

export default Signup;
