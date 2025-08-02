import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Adminsidebar from "../sidebar/adminsidebar";
import { jwtDecode } from 'jwt-decode';
import { getToken } from '../../../utils/authUtils';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const token = getToken();
    if (token) {
      try {
        const decoded = jwtDecode(token);
        setUserName(decoded.name || 'Admin');
      } catch (error) {
        console.error('Error decoding token:', error);
        setUserName('Admin');
      }
    } else {
      setUserName('Admin');
    }
  }, []);

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-red-100 text-gray-800">
      {/* Sidebar */}
      <Adminsidebar />

      {/* Main Content */}
      <div className="flex-1 p-8">
        <h1 className="text-4xl font-bold mb-8">🛠️ Welcome {userName}</h1>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Edit Cardio Section */}
          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition transform hover:scale-105">
            <h2 className="text-2xl font-semibold mb-2">🏃‍♂️ Cardio Section</h2>
            <p className="text-gray-600 mb-4">Manage and edit cardio workouts.</p>
            <button
              onClick={() => navigate("/admincardio")}
              className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 w-full"
            >
              ✏️ Edit Cardio
            </button>
          </div>

          {/* Edit Weight Training Section */}
          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition transform hover:scale-105">
            <h2 className="text-2xl font-semibold mb-2">🏋️ Weight Training</h2>
            <p className="text-gray-600 mb-4">Edit strength and weight routines.</p>
            <button
              onClick={() => navigate("/adminweight")}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 w-full"
            >
              ✏️ Edit Weight Training
            </button>
          </div>

          {/* Edit Yoga Section */}
          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition transform hover:scale-105">
            <h2 className="text-2xl font-semibold mb-2">🧘 Yoga Section</h2>
            <p className="text-gray-600 mb-4">Update yoga sessions and details.</p>
            <button
              onClick={() => navigate("/adminyoga")}
              className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 w-full"
            >
              ✏️ Edit Yoga
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
