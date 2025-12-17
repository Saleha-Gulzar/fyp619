import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const SignUpComponent = ({togglePreferences, handleChange, formData}) => {
  const [passwordData, setPasswordData] = useState({ 
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');

  const handlePasswords = (e) => {
    const { id, value } = e.target;
    setPasswordData((prevData) => ({
      ...prevData,
      [id]: value
    }));
  };

  const handleCombinedChange = (e) => {
    handleChange(e);
    handlePasswords(e);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (passwordData.password !== passwordData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    togglePreferences();
  };

  return (
    <div className="flex min-h-screen">
      <div className="flex flex-col justify-center w-full px-6 py-8 md:w-1/2 md:px-16">
        <h1 className="text-3xl font-bold text-gray-800">Get Started Now</h1>

        <form className="mt-8" onSubmit={handleSubmit}>
          <div className="mb-4">
            <label 
              htmlFor="name" 
              className="block mb-1 text-sm font-medium"
            >
              Name
            </label>
            <input
              id="name"
              type="text"
              onChange={handleChange}
              required
              value={formData?.name || ""}
              placeholder="Enter your name"
              className="w-full px-3 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-600"
            />
          </div>

          <div className="mb-4">
            <label 
              htmlFor="email" 
              className="block mb-1 text-sm font-medium"
            >
              Email address
            </label>
            <input
              id="email"
              type="email"
              value={formData?.email || ""}
              required
              placeholder="Enter your email"
              onChange={handleChange}
              className="w-full px-3 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-600"
            />
          </div>

          <div className="mb-4">
            <label 
              htmlFor="password" 
              className="block mb-1 text-sm font-medium"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              onChange={handleCombinedChange}
              value={passwordData.password || ""}
              placeholder="Enter your password"
              className="w-full px-3 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-600"
            />
          </div>

          <div className="mb-4">
            <label 
              htmlFor="confirmPassword" 
              className="block mb-1 text-sm font-medium"
            >
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              type="password"
              required
              value={passwordData.confirmPassword || ""}
              onChange={handlePasswords}
              placeholder="Confirm your password"
              className="w-full px-3 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-600"
            />
            {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
          </div>

          <div className="mb-4">
            <label 
              htmlFor="role" 
              className="block mb-1 text-sm font-medium"
            >
              Role
            </label>
            <div className="flex justify-between items-center mx-3 gap-6">
                <div className="flex items-center">
                    <input
                    type="radio"
                    required
                    id="gardener"
                    name="role"
                    value="Gardener" 
                    checked={formData?.role === "Gardener"}
                    onChange={handleChange}
                    className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
                    />
                    <label htmlFor="gardener" className="ml-2">
                    Gardener
                    </label>
                </div>
                <div className="flex items-center">
                    <input
                    type="radio"
                    id="homeOwner"
                    required
                    name="role"
                    value="Home Owner"
                    checked={formData?.role === "Home Owner"} 
                    onChange={handleChange}
                    className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
                    />
                    <label htmlFor="homeOwner" className="ml-2">
                    Home Owner
                    </label>
                </div>
                <div className="flex items-center">
                    <input
                    type="radio"
                    id="supervisor"
                    name="role"
                    required
                    value="Supervisor" 
                    checked={formData?.role === "Supervisor"}
                    onChange={handleChange}
                    className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
                    />
                    <label htmlFor="supervisor" className="ml-2">
                    Supervisor
                    </label>
                </div>
            </div>

          </div>

          <div className="flex items-center mt-8 mb-6 ">
            <input
              type="checkbox"
              id="terms"
              className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
            />
            <label 
              htmlFor="terms"
              className="ml-2 text-sm"
            >
              I agree to the &nbsp;
              <a href="#" className="text-blue-600 underline hover:text-blue-700">
                terms &amp; policy
              </a>
            </label>
          </div>

          <button
            type="submit"
            className="w-full cursor-pointer py-2 text-white bg-green-800 rounded hover:bg-green-900 focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-1"
          >
            Next
          </button>
        </form>

        <div className="my-4 flex items-center">
          <hr className="flex-grow border-gray-300" />
          <span className="mx-2 text-gray-400">or</span>
          <hr className="flex-grow border-gray-300" />
        </div>

        <p className="mt-4 text-sm flex items-center justify-center">
          Have an account? &nbsp;
            <Link to="/login" className="font-medium text-blue-600 hover:text-blue-700">
            Login In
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

export default SignUpComponent;
