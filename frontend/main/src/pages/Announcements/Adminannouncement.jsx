import React, { useState, useEffect } from "react";
import Adminsidebar from "../component/sidebar/adminsidebar"; // Adjust path if needed
import { getAllAnnouncementsApi, createAnnouncementApi, deleteAnnouncementApi } from "../../api/api";

const AdminAnnouncement = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);

  const [formVisible, setFormVisible] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // Fetch announcements on component mount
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

  const handleAdd = async (e) => {
    e.preventDefault();

    try {
      console.log('Creating announcement with token:', localStorage.getItem('token'));
      const response = await createAnnouncementApi({ title, content });
      if (response.data.success) {
        setTitle("");
        setContent("");
        setFormVisible(false);
        fetchAnnouncements(); // Refresh the list
      }
    } catch (error) {
      console.error('Error creating announcement:', error);
      console.error('Error response:', error.response?.data);
      alert(`Failed to create announcement: ${error.response?.data?.message || error.message}`);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this announcement?");
    if (confirmed) {
      try {
        const response = await deleteAnnouncementApi(id);
        if (response.data.success) {
          fetchAnnouncements(); // Refresh the list
        }
      } catch (error) {
        console.error('Error deleting announcement:', error);
        alert('Failed to delete announcement');
      }
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-950 text-white">
      {/* Sidebar */}
      <Adminsidebar />

      {/* Main Content */}
      <div className="flex-1 p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-yellow-300">📢 Announcements</h1>
          <button
            onClick={() => setFormVisible(!formVisible)}
            className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg font-semibold"
          >
            {formVisible ? "Close" : "+ Add Announcement"}
          </button>
        </div>

        {/* Form */}
        {formVisible && (
          <form onSubmit={handleAdd} className="mb-10 space-y-4 max-w-2xl">
            <input
              type="text"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full p-4 rounded bg-gray-800 border border-gray-700 text-white"
              required
            />
            <textarea
              placeholder="Content"
              rows={5}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full p-4 rounded bg-gray-800 border border-gray-700 text-white"
              required
            />
            <button
              type="submit"
              className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-lg font-semibold"
            >
              Post Announcement
            </button>
          </form>
        )}

        {/* Announcement List */}
        <div className="grid gap-6 max-w-4xl">
          {loading ? (
            <p className="text-gray-400 text-lg">Loading announcements...</p>
          ) : announcements.length === 0 ? (
            <p className="text-gray-400 text-lg">No announcements yet.</p>
          ) : (
            announcements.map((item) => (
              <div
                key={item.id}
                className="bg-gray-800 p-6 rounded-lg border border-gray-700 shadow hover:shadow-lg transition"
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h2 className="text-xl font-semibold text-yellow-400">{item.title}</h2>
                    <p className="text-gray-400 text-sm mt-1">📅 {new Date(item.date).toLocaleDateString()}</p>
                  </div>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="text-red-500 hover:text-red-700 font-semibold text-sm"
                  >
                    ✖ Delete
                  </button>
                </div>
                <p className="text-gray-200 mt-2">{item.content}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminAnnouncement;
