import React from "react";
import { useNavigate } from "react-router-dom";
import {
FaUserGraduate,
  FaChalkboardTeacher,
  FaBook,
  FaChartBar,
  FaUsersCog,
  FaCog,
  FaSignOutAlt,
  FaHeartbeat,
  FaDumbbell,
  FaSpa,
  FaEnvelope,
} from "react-icons/fa";
import { logout } from "../../../utils/authUtils";

const Adminsidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
  };

  return (
    <aside className="w-64 bg-gradient-to-b from-purple-800 to-black p-6 flex flex-col justify-between min-h-screen">
      <div>
        <h2 className="text-2xl font-bold mb-8 text-white">🏋️ Manage</h2>
        <nav className="space-y-4 text-sm">
          <SidebarItem
            icon={<FaUserGraduate />}
            label="DashBoard"
            onClick={() => navigate("/admindashboard")}
          />
          
          <SidebarItem
            icon={<FaHeartbeat />}
            label="cardio"
            onClick={() => navigate("/admincardio")}
          />
          <SidebarItem
            icon={<FaDumbbell />}
            label="weight"
            onClick={() => navigate("/adminweight")}
          />
          <SidebarItem
            icon={<FaSpa />}
            label="yoga"
            onClick={() => navigate("/adminyoga")}
          />
          <SidebarItem
            icon={<FaUserGraduate />}
            label="User"
            onClick={() => navigate("/UserList")}
          />
          <SidebarItem
            icon={<FaBook />}
            label="Announcement"
            onClick={() => navigate("/adminannouncement")}
          />
          <SidebarItem
            icon={<FaEnvelope />}
            label="User Requests"
            onClick={() => navigate("/adminrequest")}
          />
          
          
          {/* <SidebarItem
            icon={<FaUsersCog />}
            label="Users"
            onClick={() => navigate("/Users")}
          /> */}
          {/* <SidebarItem
            icon={<FaCog />}
            label="Settings"
            onClick={() => navigate("/Settings")}
          /> */}
        </nav>
      </div>

      {/* Logout button */}
      <div className="pt-4 border-t border-purple-900">
        <SidebarItem
          icon={<FaSignOutAlt />}
          label="Logout"
          onClick={handleLogout}
        />
        <p className="text-xs text-gray-400 text-center mt-4">
          © {new Date().getFullYear()} GYmManage
        </p>
      </div>
    </aside>
  );
};

const SidebarItem = ({ icon, label, onClick }) => (
  <div
    onClick={onClick}
    className="flex items-center gap-3 text-gray-300 hover:text-green-400 cursor-pointer transition py-2"
  >
    <span className="text-lg">{icon}</span>
    <span>{label}</span>
  </div>
);

export default Adminsidebar;