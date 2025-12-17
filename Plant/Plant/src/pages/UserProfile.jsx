import React, { useState, useEffect } from 'react';
import axios from 'axios';
import preferenceOptions from '../data/plantData'; 
import { Link } from 'react-router-dom';
const UserProfile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const user = JSON.parse(localStorage.getItem('user'));
        const response = await axios.get(
            `http://localhost:8080/user/getUser/${user.id}`
        );
        const data = response.data;
        if (data.success) {
          setFormData({
            id: data.id,
            name: data.name,
            email: data.email,
            location: data.location,
            soilType: data.soilType,
            climate: data.climate,
            experience: data.experience,
            sunlightAvailbility: data.sunlightAvailbility,
            preferredPlantType: data.preferredPlantType || [],
          });
        } else {
          throw new Error('Response indicates failure.');
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUserProfile();
  }, []);

  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;
    if (type === 'checkbox') {
      setFormData((prevData) => ({
        ...prevData,
        preferredPlantType: checked
          ? [...prevData.preferredPlantType, id]
          : prevData.preferredPlantType.filter((plant) => plant !== id),
      }));
    } else {
      setFormData((prevData) => ({
        ...prevData,
        [id]: value,
      }));
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        `http://localhost:8080/user/updateProfile/${formData.id}`,
        formData
      );
      console.log('Profile updated successfully:', response.data);
      if (response.data.success) {
        setFormData({
          id: response.data.id,
          name: response.data.name,
          email: response.data.email,
          location: response.data.location,
          soilType: response.data.soilType,
          climate: response.data.climate,
          experience: response.data.experience,
          sunlightAvailbility: response.data.sunlightAvailbility,
          preferredPlantType: response.data.preferredPlantType || [],
        });
      } else {
        throw new Error('Response indicates failure.');
      }
      setIsEditing(false);
    } catch (err) {
      console.error('Error updating profile:', err);
      alert('Error updating profile. Please try again.');
    }
  };

  const handleCancel = () => {

    setIsEditing(false);
  };

  
  if (!formData) return <div>No data available.</div>;

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">User Profile</h1>
      {/* View Mode */}
      {!isEditing ? (
        <div className="bg-white shadow p-6 rounded">
          <p>
            <strong>Name:</strong> {formData.name}
          </p>
          <p>
            <strong>Email:</strong> {formData.email}
          </p>
          <p>
            <strong>Location:</strong> {formData.location}
          </p>
          <p>
            <strong>Soil Type:</strong> {formData.soilType}
          </p>
          <p>
            <strong>Climate:</strong> {formData.climate}
          </p>
          <p>
            <strong>Gardening Experience:</strong> {formData.experience}
          </p>
          <p>
            <strong>Sunlight Availability:</strong>{' '}
            {formData.sunlightAvailbility}
          </p>
          <p>
            <strong>Preferred Plant Type:</strong>{' '}
            {formData.preferredPlantType.join(', ')}
          </p>
          <div className="mt-6 flex gap-4">
            <button
              onClick={() => setIsEditing(true)}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Edit Profile
            </button>
            <Link to='/changePassword'
              className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600"
            >
              Change Password
            </Link>
          </div>
        </div>
      ) : (
        // Edit Mode: Render all fields as inputs (email is read-only).
        <form onSubmit={handleSave} className="bg-white shadow p-6 rounded">
          <div className="mb-4">
            <label htmlFor="name" className="block text-sm font-medium">
              Name:
            </label>
            <input
              id="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded"
            />
          </div>
          <div className="mb-4">
            <label htmlFor="email" className="block text-sm font-medium">
              Email:
            </label>
            <input
              id="email"
              type="email"
              value={formData.email}
              disabled
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded bg-gray-100"
            />
          </div>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label htmlFor="location" className="block text-sm font-medium">
                Location:
              </label>
              <select
                id="location"
                value={formData.location}
                onChange={handleChange}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded"
              >
                {preferenceOptions.cities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="climate" className="block text-sm font-medium">
                Climate:
              </label>
              <select
                id="climate"
                value={formData.climate}
                onChange={handleChange}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded"
              >
                {preferenceOptions.climate.map((climate) => (
                  <option key={climate} value={climate}>
                    {climate}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="mb-4">
            <label htmlFor="soilType" className="block text-sm font-medium">
              Soil Type:
            </label>
            <select
              id="soilType"
              value={formData.soilType}
              onChange={handleChange}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded"
            >
              {preferenceOptions.soilTypes.map((soil) => (
                <option key={soil} value={soil}>
                  {soil}
                </option>
              ))}
            </select>
          </div>
          <div className="mb-4">
            <label htmlFor="experience" className="block text-sm font-medium">
              Gardening Experience:
            </label>
            <select
              id="experience"
              value={formData.experience}
              onChange={handleChange}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded"
            >
              {preferenceOptions.gardeningExperience.map((exp) => (
                <option key={exp} value={exp}>
                  {exp}
                </option>
              ))}
            </select>
          </div>
          <div className="mb-4">
            <label
              htmlFor="sunlightAvailbility"
              className="block text-sm font-medium"
            >
              Sunlight Availability:
            </label>
            <select
              id="sunlightAvailbility"
              value={formData.sunlightAvailbility}
              onChange={handleChange}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded"
            >
              {preferenceOptions.sunlight.map((sunlight) => (
                <option key={sunlight} value={sunlight}>
                  {sunlight}
                </option>
              ))}
            </select>
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium">
              Preferred Plant Type:
            </label>
            <div className="flex items-center gap-4">
              {['Vegetable', 'Flower', 'Fruit'].map((plant) => (
                <div key={plant} className="flex items-center">
                  <input
                    type="checkbox"
                    id={plant}
                    checked={formData.preferredPlantType.includes(plant)}
                    onChange={handleChange}
                    className="w-4 h-4 text-green-600 border-gray-300 rounded"
                  />
                  <label htmlFor={plant} className="ml-2">
                    {plant}
                  </label>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-6 flex gap-4">
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Save Changes
            </button>
            <button
              type="button"
              onClick={handleCancel}
              className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default UserProfile;
