import React, { useState, useEffect } from "react";
import Usersidebar from "../component/sidebar/usersidebar";
import { getAllAnnouncementsApi } from "../../api/api";

const UserAnnouncement = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const fetchAnnouncements = async () => {
    try {
      setLoading(true);
      const response = await getAllAnnouncementsApi();
      if (response.data.success) {
        setAnnouncements(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching announcements:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <Usersidebar />

      <main className="flex-1 p-8 overflow-auto">
        <h1 className="text-4xl font-bold text-yellow-300 mb-10">📢 Latest Announcements</h1>

        <div className="grid gap-6 max-w-4xl">
          {loading ? (
            <p className="text-gray-400 text-lg">Loading announcements...</p>
          ) : announcements.length === 0 ? (
            <p className="text-gray-400 text-lg">No announcements available.</p>
          ) : (
            announcements.map((item) => (
              <div
                key={item.id}
                className="bg-gray-800 p-6 rounded-lg border border-gray-700 shadow hover:shadow-lg transition"
              >
                <div className="flex justify-between items-center mb-2">
                  <h2 className="text-xl font-semibold text-yellow-400">{item.title}</h2>
                  <span className="text-sm text-gray-400">📅 {new Date(item.date).toLocaleDateString()}</span>
                </div>
                <p className="text-gray-200">{item.content}</p>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
};

export default UserAnnouncement;
