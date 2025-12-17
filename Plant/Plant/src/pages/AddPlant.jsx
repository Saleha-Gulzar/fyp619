import React, { useState } from 'react';
import plantData from '../data/plantData';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const AddPlant = () => {
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    age: null,
    soil: '',
    growthStage: '',
    wateringInterval: null,
    fertilizationInterval: null,
    lastWateredAt: new Date(),
    lastFertilizedAt: null,
  });

  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [id]: value,
    }));
  };

  const handleAddPlant = async (e) => {
    const user = JSON.parse(localStorage.getItem('user'));
    e.preventDefault();

    try {
      console.log(formData);
      
      const response = await axios.post(`http://localhost:8080/plant/addPlant/${user.id}`, formData);
      console.log(response);
      if (response.data.success) {
        setSuccess('Plant added successfully!');
        navigate('/home');
      }
    } catch (error) {
      alert('Error adding plant. Please try again.');
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-6 p-6 bg-white">
      <h2 className="text-3xl font-extrabold mb-8 text-center">Add Plant</h2>
      <form onSubmit={handleAddPlant} className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div>
          <label className="block text-gray-700 font-semibold mb-2" htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            placeholder='Enter the name of your Plant'
            required
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-2" htmlFor="type">Type</label>
          <select
            id="type"
            onChange={handleChange}
            required
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
          >
            <option value="">Select Plant Type</option>
            {plantData.plantType.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-2" htmlFor="age">PlantedAt</label>
          <input
            id="age"
            type="date"
            required
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-2" htmlFor="soil">Soil</label>
          <select
            id="soil"
            required
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
          >
            <option value="">Select Soil Type</option>
            {plantData.soilTypes.map((soil) => (
              <option key={soil} value={soil}>{soil}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-2" htmlFor="growthStage">Growth Stage</label>
          <select
            id="growthStage"
            required
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
          >
            <option value="">Select Growth Stage</option>
            {plantData.growthStages.map((stage) => (
              <option key={stage} value={stage}>{stage}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-2" htmlFor="wateringInterval">Watering Interval (days)</label>
          <input
            id="wateringInterval"
            required
            onChange={handleChange}
            type="number"
            min="0"
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-2" htmlFor="fertilizationInterval">Fertilization Interval (days)</label>
          <input
            id="fertilizationInterval"
            type="number"
            min="0"
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-2" htmlFor="lastWateredAt">Last Watered At</label>
          <input
            id="lastWateredAt"
            type="date"
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-2" htmlFor="lastFertilizedAt">Last Fertilized At</label>
          <input
            id="lastFertilizedAt"
            type="date"
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
          />
        </div>

       <div className="md:col-span-3 flex gap-16 justify-center mt-6">
          <button
            type="submit"
            className="bg-blue-600 w-[40%] cursor-pointer hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400"
          >
            Add Plant
          </button>
          <Link
            to='/home'
            className="bg-red-700 w-[40%] text-center cursor-pointer hover:bg-red-800 text-white font-bold py-3 px-8 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400"
          >
            Cancel
          </Link>
        </div>

        {success && <p className="mt-2 text-sm text-green-600">{success}</p>}
      </form>
    </div>
  );
};

export default AddPlant;
