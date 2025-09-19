import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import logo from './assets/logo.png';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [showForgotForm, setShowForgotForm] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotMessage, setForgotMessage] = useState('');

  // Sample credentials for demo
  const SAMPLE_EMAIL = "demo@esgenius.com";
  const SAMPLE_PASSWORD = "demo1234";

  const handleLogin = async (e) => {
    e.preventDefault();

    // Demo login logic (remove when backend is ready)
    if (email === SAMPLE_EMAIL && password === SAMPLE_PASSWORD) {
      navigate('/dashboard');
      return;
    }

    // Backend login (keep for future)
    try {
      const response = await axios.post('http://localhost:5000/api/login', {
        email,
        password,
      });

      if (response.data.success) {
        navigate('/dashboard');
      } else {
        setMessage('❌ Invalid email or password');
      }
    } catch (error) {
      setMessage('❌ Unable to connect to server. Please try again later.');
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/api/forgot-password', {
        email: forgotEmail,
      });
      if (response.data.success) {
        setForgotMessage('Reset link sent successfully!');
      } else {
        setForgotMessage('Email not found');
      }
    } catch (error) {
      setForgotMessage('Error sending reset link');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1b3a2d] to-[#2a4a33] flex items-center justify-center font-[Inter]">
      <div className="bg-white/10 backdrop-blur-md p-8 rounded-xl w-full max-w-md shadow-xl border border-white/30">
        <div className="text-center mb-6">
          <img src={logo} alt="E-S-Genius Logo" className="w-14 h-14 mx-auto mb-4" />
          <h1 className="text-white text-2xl font-bold mt-2">E-S-Genius Login</h1>
        </div>

        {/* Show sample credentials */}
        <div className="mb-4 text-center text-xs text-gray-200">
          <div>
            <span className="font-semibold">Sample Login:</span>
          </div>
          <div>
            <span>Email:</span> <span className="font-mono">{SAMPLE_EMAIL}</span>
          </div>
          <div>
            <span>Password:</span> <span className="font-mono">{SAMPLE_PASSWORD}</span>
          </div>
        </div>

        {!showForgotForm ? (
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="text-white text-sm">Email</label>
              <input
                type="email"
                className="w-full mt-1 p-2 rounded bg-white/20 text-white placeholder-gray-200 focus:outline-none"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email"
                required
              />
            </div>
            <div>
              <label className="text-white text-sm">Password</label>
              <input
                type="password"
                className="w-full mt-1 p-2 rounded bg-white/20 text-white placeholder-gray-200 focus:outline-none"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                required
              />
            </div>
            {message && (
              <p className="text-red-400 text-base font-semibold text-center mt-2">{message}</p>
            )}
            <button
              type="submit"
              className="w-full bg-[#298f38] hover:bg-[#32893b] text-white py-2 rounded transition-all"
            >
              Login
            </button>
            <div className="mt-3 text-right text-sm">
              <button
                onClick={() => setShowForgotForm(true)}
                className="text-white underline hover:text-gray-300"
                type="button"
              >
                Forgot Password?
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleForgotPassword} className="space-y-5">
            <div>
              <label className="text-white text-sm">Enter your registered email</label>
              <input
                type="email"
                className="w-full mt-1 p-2 rounded bg-white/20 text-white placeholder-gray-200 focus:outline-none"
                value={forgotEmail}
                onChange={(e) => setForgotEmail(e.target.value)}
                placeholder="you@example.com"
                required
              />
            </div>
            {forgotMessage && (
              <p className="text-green-300 text-sm text-center">{forgotMessage}</p>
            )}
            <button
              type="submit"
              className="w-full bg-[#3a7a44] hover:bg-[#4f9a56] text-white py-2 rounded transition-all"
            >
              Send Reset Link
            </button>
            <div className="mt-3 text-right text-sm">
              <button
                onClick={() => setShowForgotForm(false)}
                className="text-white underline hover:text-gray-300"
                type="button"
              >
                Back to Login
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default Login;

