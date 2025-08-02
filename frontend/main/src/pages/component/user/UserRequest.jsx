import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { createRequestApi, getUserRequestsApi } from '../../../api/api';
import Usersidebar from '../sidebar/usersidebar';
import { jwtDecode } from 'jwt-decode';
import { getToken } from '../../../utils/authUtils';

const UserRequest = () => {
  const navigate = useNavigate();
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [requests, setRequests] = useState([]);
  const [userName, setUserName] = useState('');
  const [showForm, setShowForm] = useState(false);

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
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const response = await getUserRequestsApi();
      if (response.data.success) {
        setRequests(response.data.requests);
      }
    } catch (error) {
      console.error('Error fetching requests:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!subject.trim() || !message.trim()) {
      toast.error('Please fill in all fields');
      return;
    }

    try {
      console.log('Sending request:', { subject, message });
      const response = await createRequestApi({ subject, message });
      console.log('Create request response:', response.data);
      if (response.data.success) {
        toast.success('Request sent successfully!');
        setSubject('');
        setMessage('');
        setShowForm(false);
        fetchRequests();
      }
    } catch (error) {
      console.error('Create request error:', error);
      toast.error(error?.response?.data?.message || 'Failed to send request');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'approved': return 'text-green-600 bg-green-100';
      case 'rejected': return 'text-red-600 bg-red-100';
      case 'in_progress': return 'text-blue-600 bg-blue-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'pending': return 'Pending';
      case 'approved': return 'Approved';
      case 'rejected': return 'Rejected';
      case 'in_progress': return 'In Progress';
      default: return status;
    }
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-green-900 via-gray-800 to-gray-700 text-green-500">
      {/* Sidebar */}
      <Usersidebar />

      {/* Main Content */}
      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-8">📝 Request to Admin</h1>

        {/* Create Request Button */}
        <div className="mb-6">
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition duration-300"
          >
            {showForm ? 'Cancel' : 'Create New Request'}
          </button>
        </div>

        {/* Request Form */}
        {showForm && (
          <div className="bg-white bg-opacity-10 p-6 rounded-xl mb-8">
            <h2 className="text-2xl font-semibold mb-4">New Request</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Subject</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-gray-800"
                  placeholder="Enter request subject"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-gray-800"
                  rows="4"
                  placeholder="Describe your request in detail"
                  required
                />
              </div>
              <button
                type="submit"
                className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition duration-300"
              >
                Send Request
              </button>
            </form>
          </div>
        )}

        {/* Requests List */}
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold mb-4">Your Requests</h2>
          {requests.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              <p>No requests found. Create your first request!</p>
            </div>
          ) : (
            requests.map((request) => (
              <div key={request.id} className="bg-white bg-opacity-10 p-6 rounded-xl">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-semibold">{request.subject}</h3>
                    <p className="text-sm text-gray-400">
                      {new Date(request.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(request.status)}`}>
                    {getStatusText(request.status)}
                  </span>
                </div>
                <p className="text-gray-300 mb-4">{request.message}</p>
                
                {request.adminResponse && (
                  <div className="bg-blue-900 bg-opacity-30 p-4 rounded-lg">
                    <h4 className="font-semibold text-blue-300 mb-2">
                      Admin Response ({request.adminName})
                    </h4>
                    <p className="text-blue-200">{request.adminResponse}</p>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default UserRequest; 