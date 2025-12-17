import React from 'react';
import { Link } from 'react-router-dom';
import preferenceOptions from '../data/plantData';

const Preferences = ({ togglePreferences, handleChange, formData, handleSubmit }) => {
  return (
    <div className="flex min-h-screen">
      <div className="flex flex-col justify-center w-full px-6 py-8 md:w-1/2 md:px-16">
        <h1 className="text-3xl font-bold text-gray-800">Get Started Now</h1>

        <form className="mt-8">
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label htmlFor="location" className="block mb-1 text-sm font-medium">
                Location
              </label>
              <select
                id="location"
                onChange={handleChange}
                value={formData.location}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-600"
              >
                <option value="">Select Location</option>
                {preferenceOptions.cities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="climate" className="block mb-1 text-sm font-medium">
                Climate
              </label>
              <select
                id="climate"
                onChange={handleChange}
                value={formData.climate}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-600"
              >
               <option value="">Select Climate</option> 
                {preferenceOptions.climate.map((climate) => (
                  <option key={climate} value={climate}>
                    {climate}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mb-4">
            <label htmlFor="soilType" className="block mb-1 text-sm font-medium">
              Soil Type
            </label>
            <select
              id="soilType"
              value={formData.soilType}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-600"
            >
              <option value="">Select Soil Type</option>
              {preferenceOptions.soilTypes.map((soil) => (
                <option key={soil} value={soil}>
                  {soil}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-4">
            <label htmlFor="experience" className="block mb-1 text-sm font-medium">
              Gardening Experience
            </label>
            <select
              id="experience"
              value={formData.experience}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-600"
            >
              <option value="">Select Gardening Experience</option>
              {preferenceOptions.gardeningExperience.map((experience) => (
                <option key={experience} value={experience}>
                  {experience}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-4">
            <label htmlFor="sunlightAvailbility" className="block mb-1 text-sm font-medium">
              Sunlight Availability
            </label>
            <select
              id="sunlightAvailbility"
              value={formData.sunlightAvailbility}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-600"
            >
              <option value="">Select Sunlight Availability</option>
              {preferenceOptions.sunlight.map((sunlight) => (
                <option key={sunlight} value={sunlight}>
                  {sunlight}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-4">
            <label className="block mb-1 text-sm font-medium">Preferred Plant Type:</label>
            <div className="flex justify-between">
              {['Vegetable', 'Flower', 'Fruit'].map((plant) => (
                <div key={plant} className="flex items-center">
                  <input
                    type="checkbox"
                    id={plant}
                    checked={formData.preferredPlantType.includes(plant)}
                    onChange={handleChange}
                    className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
                  />
                  <label htmlFor={plant} className="ml-2">
                    {plant}
                  </label>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-between gap-6 mt-8">
            <button
              type="button"
              onClick={togglePreferences}
              className="cursor-pointer px-6 grow-1 py-2 text-white bg-blue-600 rounded hover:bg-blue-700"
            >
              Previous
            </button>
            <button
              type="submit"
              onClick={handleSubmit}
              className="cursor-pointer px-6 grow-1 py-2 text-white bg-green-800 rounded hover:bg-green-900"
            >
              Signup
            </button>
          </div>
        </form>

        <div className="my-4 flex items-center">
          <hr className="flex-grow border-gray-300" />
          <span className="mx-2 text-gray-400">Or</span>
          <hr className="flex-grow border-gray-300" />
        </div>

        <p className="mt-4 text-sm flex items-center justify-center">
          Have an account?&nbsp;
          <Link to="/login" className="font-medium text-blue-600 hover:text-blue-700">
            Sign In
          </Link>
        </p>
      </div>

      <div className="hidden md:block md:w-1/2">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: "url('../public/branches.PNG')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
      </div>
    </div>
  );
};

export default Preferences;
