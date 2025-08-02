import React, { useState, useEffect } from "react";
import Adminsidebar from "../sidebar/adminsidebar";
import { getAllUsersApi, getAllUsersPublicApi } from "../../../api/api";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [formVisible, setFormVisible] = useState(false);
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    age: "",
    address: "",
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      console.log('Fetching users with token:', localStorage.getItem('token'));
      
      // Try the authenticated endpoint first
      try {
        const response = await getAllUsersApi();
        console.log('Users response:', response.data);
        if (response.data.success) {
          setUsers(response.data.data);
          return;
        }
      } catch (authError) {
        console.log('Auth endpoint failed, trying public endpoint:', authError.response?.data);
      }
      
      // Fallback to public endpoint for testing
      const publicResponse = await getAllUsersPublicApi();
      console.log('Public users response:', publicResponse.data);
      if (publicResponse.data.success) {
        setUsers(publicResponse.data.data);
      }
    } catch (error) {
      console.error('Error fetching users:', error);
      console.error('Error response:', error.response?.data);
      alert(`Failed to fetch users: ${error.response?.data?.message || error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleAddUser = (e) => {
    e.preventDefault();
    if (!newUser.name || !newUser.email || !newUser.age || !newUser.address) return;

    const newEntry = {
      id: Date.now(),
      ...newUser,
    };

    setUsers([newEntry, ...users]);
    setNewUser({ name: "", email: "", age: "", address: "" });
    setFormVisible(false);
  };

  const handleDeleteUser = (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this user?");
    if (confirmed) {
      setUsers(users.filter((user) => user.id !== id));
    }
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-red-100 text-gray-800">
      <Adminsidebar />

      <div className="flex-1 p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">👥 User List</h1>
          <div className="flex items-center gap-4">
            <span className="text-2xl font-bold text-gray-600">
              Total Users: {loading ? "Loading..." : users.length}
            </span>
            {/* <button
              onClick={() => setFormVisible(!formVisible)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
            >
              {formVisible ? "Close" : "+ Add User"}
            </button> */}
          </div>
        </div>

        {formVisible && (
          <form onSubmit={handleAddUser} className="bg-white p-6 rounded-lg shadow mb-8 space-y-4">
            <input
              type="text"
              placeholder="Name"
              value={newUser.name}
              onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
              className="w-full p-2 border rounded"
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={newUser.email}
              onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
              className="w-full p-2 border rounded"
              required
            />
            <input
              type="number"
              placeholder="Age"
              value={newUser.age}
              onChange={(e) => setNewUser({ ...newUser, age: e.target.value })}
              className="w-full p-2 border rounded"
              required
            />
            <input
              type="text"
              placeholder="Address"
              value={newUser.address}
              onChange={(e) => setNewUser({ ...newUser, address: e.target.value })}
              className="w-full p-2 border rounded"
              required
            />
            <button
              type="submit"
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
            >
              Add User
            </button>
          </form>
        )}

        {loading ? (
          <div className="text-center py-8">
            <p className="text-gray-600 text-lg">Loading user details...</p>
          </div>
        ) : users.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-600 text-lg">No users found.</p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {users.map((user) => (
              <div key={user.id} className="bg-white p-5 rounded shadow space-y-2">
                <div className="flex justify-between items-start">
                  <h2 className="text-xl font-semibold">{user.name}</h2>
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    user.role === 'admin' ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'
                  }`}>
                    {user.role || 'user'}
                  </span>
                </div>
                <p><strong>📧 Email:</strong> {user.email}</p>
                <p><strong>🎂 Age:</strong> {user.age}</p>
                <p><strong>📍 Address:</strong> {user.address}</p>
                <p><strong>📅 Joined:</strong> {new Date(user.created_at).toLocaleDateString()}</p>
                {/* <button
                  onClick={() => handleDeleteUser(user.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                >
                  Delete
                </button> */}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserList;
