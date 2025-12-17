import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:8080/auth/forgotPassword', { email });
      setStatusMsg('✅ A reset link has been sent to your email.');
    } catch (error) {
      console.error(error);
      setStatusMsg('❌ Unable to send reset link. Please try again.');
    }
  };

  return (
    <div className="flex min-h-screen">
      <div className="flex flex-col justify-center w-full px-6 py-8 md:w-1/2 md:px-16">
        <h1 className="text-3xl font-bold">Forgot Password?</h1>
        <p className="mt-2 text-gray-600">
          Enter your email and we’ll send you a link to reset your password.
        </p>

        <form className="mt-8" onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="email" className="block mb-1 text-sm font-medium">
              Email address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Enter your email"
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-600"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2 mt-6 text-white bg-green-800 rounded hover:bg-green-900 focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-1"
          >
            Send Reset Link
          </button>
        </form>

        {statusMsg && (
          <p className="mt-4 text-center text-sm text-gray-700">{statusMsg}</p>
        )}

        <div className="flex items-center justify-center mt-6">
          <div className="flex-grow border-t border-gray-300"></div>
          <span className="px-2 text-gray-500">Or</span>
          <div className="flex-grow border-t border-gray-300"></div>
        </div>

        <p className="mt-4 text-sm flex items-center justify-center">
          Remembered your password?&nbsp;
          <Link to="/login" className="font-medium text-blue-600 hover:text-blue-700">
            Log In
          </Link>
        </p>
      </div>

      <div className="hidden md:block md:w-1/2">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: "url('/branches.PNG')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
      </div>
    </div>
  );
};

export default ForgotPassword;
