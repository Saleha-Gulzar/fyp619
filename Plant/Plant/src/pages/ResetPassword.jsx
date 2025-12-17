// src/pages/ResetPassword.jsx
import React, { useState } from 'react';
import { FiLock, FiCheckCircle } from 'react-icons/fi';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

export default function ResetPassword() {
  const { userId } = useParams();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [msg, setMsg] = useState('');
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirm) {
      setMsg("Passwords don't match");
      return;
    }
    try {
      const { data } = await axios.post(
        `http://localhost:8080/auth/${userId}/resetPassword`,
        { password }
      );
      setMsg(data.message);
      setSuccess(true);
    } catch (err) {
      setMsg(err.response?.data?.message || 'Error resetting password');
    }
  };

  return (
    <div className="flex min-h-screen">
      {/* Left Form Panel */}
      <div className="flex flex-col justify-center w-full px-6 py-8 md:w-1/2 md:px-16">
        <h1 className="text-3xl font-bold">Reset Your Password</h1>
        <p className="mt-2 text-gray-600">
          Enter your new password below to secure your account.
        </p>

        {!success ? (
          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            {/* New Password */}
            <div className="relative mb-4">
              <FiLock className="absolute top-3 left-3 text-gray-400" />
              <input
                type="password"
                required
                placeholder="New password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-600"
              />
            </div>

            {/* Confirm Password */}
            <div className="relative">
              <FiLock className="absolute top-3 left-3 text-gray-400" />
              <input
                type="password"
                required
                placeholder="Confirm password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-600"
              />
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center py-2 mt-6 text-white bg-green-800 rounded hover:bg-green-900 focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-1"
            >
              <FiCheckCircle className="mr-2" />
              Change Password
            </button>
          </form>
        ) : (
          <div className="mt-8 text-center">
            <FiCheckCircle className="mx-auto text-green-600 text-5xl" />
            <p className="mt-4 text-lg font-semibold text-gray-800">{msg}</p>
            <p className="mt-2 text-gray-600">
              Your password has been reset. You can now
              <Link to="/login" className="ml-1 text-green-700 font-medium hover:underline">
                log in
              </Link>.
            </p>
          </div>
        )}

        {/* Status Message for errors */}
        {!success && msg && (
          <p className="mt-4 text-center text-sm text-red-600">{msg}</p>
        )}
      </div>

      {/* Right Image Panel */}
      <div className="hidden md:block md:w-1/2">
        <div
          className="w-full h-full bg-cover bg-center"
          style={{ backgroundImage: "url('/branches.PNG')" }}
        />
      </div>
    </div>
  );
}
