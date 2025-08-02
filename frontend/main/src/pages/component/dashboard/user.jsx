import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaHeartbeat, FaDumbbell, FaSpa } from "react-icons/fa";
import Usersidebar from "../sidebar/usersidebar";
import { jwtDecode } from 'jwt-decode';
import { getToken } from '../../../utils/authUtils';

const UserDashboard = () => {
  const navigate = useNavigate();
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const token = getToken();
    if (token) {
      try {
        const decoded = jwtDecode(token);
        setUserName(decoded.name || 'User');
      } catch (error) {
        console.error('Error decoding token:', error);
        setUserName('User');
      }
    } else {
      setUserName('User');
    }
  }, []);

  return (
    <div
      className="flex min-h-screen bg-gradient-to-br from-green-900 via-gray-800 to-gray-700 text-green-500"
    >
      <Usersidebar />

      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-10">🏋️‍♀️ Welcome {userName}</h1>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <Card
            title="Cardio Training"
            icon={<FaHeartbeat size={50} />}
            onClick={() => navigate("/usercardio")}
          />
          <Card
            title="Weight Training"
            icon={<FaDumbbell size={50} />}
            onClick={() => navigate("/userweight")}
          />
          <Card
            title="Yoga Sessions"
            icon={<FaSpa size={50} />}
            onClick={() => navigate("/useryoga")}
          />
        </div>
      </div>
    </div>
  );
};

const Card = ({ title, icon, onClick }) => (
  <div
    onClick={onClick}
    className="cursor-pointer bg-white bg-opacity-10 p-6 rounded-xl shadow hover:bg-opacity-20 transition hover:scale-105 text-center"
  >
    <div className="mb-4 text-green-400 flex justify-center">{icon}</div>
    <h2 className="text-xl font-semibold">{title}</h2>
  </div>
);

export default UserDashboard;
