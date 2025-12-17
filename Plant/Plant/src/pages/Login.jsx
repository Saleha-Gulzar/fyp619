import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
const [formData, setFormData] = useState({
  email: '',
  password: '',
})

const navigate = useNavigate()
const handleChange = (e) => {
  const {id, value} = e.target;
  setFormData((prevData) => ({
    ...prevData, 
    [id]: value
  }))
}
  const handleSubmit = async (e) => {
    e.preventDefault(); 
    try {
      const response = await axios.post('http://localhost:8080/auth/login', formData)
      console.log('Form submitted successfully:', response.data);
      const {id, jwtToken, name, email, location, role } = response.data
      console.log(id, jwtToken, name, email);
      console.log(response);
      
      localStorage.setItem('user', JSON.stringify({id, jwtToken, name, email, location, role}))   
      console.log(localStorage.getItem("user"));
      navigate('/home');
    } catch (error) {
      console.error('Error during form submission:', error.message);
      alert('Wrong Credentials');
    }
  }
  return (
    <div className="flex min-h-screen">
      <div className="flex flex-col justify-center w-full px-6 py-8 md:w-1/2 md:px-16">
        <h1 className="text-3xl font-bold">Welcome back!</h1>
        <p className="mt-2 text-gray-600">Enter your credentials to access your account</p>

        <form className="mt-8" onSubmit={handleSubmit} method='POST'>
          <div className="mb-4">
            <label 
              htmlFor="email" 
              className="block mb-1 text-sm font-medium "
            >
              Email address
            </label>
            <input
              id="email"
              type="email"
              onChange={handleChange}
              required
              placeholder="Enter your email"
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-600"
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
              onChange={handleChange}
              required
              placeholder="Password"
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-600"
            />
          </div>

          <div className="flex items-center justify-between mb-6">
           
            <a 
              href="/forgotPassword"
              className="text-sm text-blue-600 hover:text-blue-700"
            >
              Forgot password?
            </a>
          </div>

          <button
            type="submit"
            className="w-full cursor-pointer py-2 mt-12 text-white bg-green-800 rounded hover:bg-green-900 focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-1"
          >
            Log In
          </button>
        </form>
        <div className="flex items-center justify-center mt-4">
                <div className="flex-grow border-t border-gray-300"></div>
                <span className="px-2 text-gray-500">Or</span>
                <div className="flex-grow border-t border-gray-300"></div>
            </div>
        <p className="mt-4 text-sm flex items-center justify-center">
          Have an account? &nbsp;
            <Link to="/signup" className="font-medium text-blue-600 hover:text-blue-700">
            Sign Up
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

export default Login;
