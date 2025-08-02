import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom'; 
import toast from 'react-hot-toast';
import { loginUserApi } from '../api/api';
import { jwtDecode } from 'jwt-decode';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [tabId, setTabId] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Generate a unique tab ID if it doesn't exist
    let currentTabId = sessionStorage.getItem('tabId');
    if (!currentTabId) {
      currentTabId = 'tab_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
      sessionStorage.setItem('tabId', currentTabId);
    }
    setTabId(currentTabId);
  }, []);

  const submit = async (e) => {
    e.preventDefault();

    if (email === '' || password === '') {
      setError("Email and Password are required.");
      return;
    }

    setError('');
    try {
      const response = await loginUserApi({ email, password });

      if (response.data.success) {
        // Store token with tab-specific key
        const tokenKey = `token_${tabId}`;
        const userKey = `user_${tabId}`;
        
        sessionStorage.setItem(tokenKey, response.data.token);
        sessionStorage.setItem(userKey, JSON.stringify(response.data.user));
        
        toast.success(response?.data?.message);

        const decode = jwtDecode(response?.data?.token);
        setTimeout(() => {
          if (decode.role === "user") {
            navigate('/userdashboard');
          } else {
            navigate('/admindashboard');
          }
        }, 1000);
      } else {
        toast.error(response.data.message);
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "Login failed.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-900 via-purple-900 to-black px-4">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Login</h2>
        <form onSubmit={submit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
          </div>
          {error && <p className="text-red-600 text-sm">{error}</p>}
          <button
            type="submit"
            className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition duration-300"
          >
            Login In
          </button>
        </form>

        <p className="text-sm text-center text-gray-600 mt-4">
          Don't have an account?{' '}
          <Link to="/signupuser" className="text-purple-600 hover:underline">Sign up</Link>
        </p>

        <div className="mt-6 text-center">
          <Link
            to="/"
            className="inline-block px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
          >
            Go to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;