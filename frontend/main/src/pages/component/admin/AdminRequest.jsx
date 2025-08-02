import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { getAllRequestsApi, respondToRequestApi, testRequestsApi } from '../../../api/api';
import Adminsidebar from '../sidebar/adminsidebar';
import { jwtDecode } from 'jwt-decode';
import { getToken } from '../../../utils/authUtils';

const AdminRequest = () => {
  const navigate = useNavigate();
  const [requests, setRequests] = useState([]);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [adminResponse, setAdminResponse] = useState('');
  const [status, setStatus] = useState('pending');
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
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const response = await getAllRequestsApi();
      console.log('Admin requests response:', response.data);
      if (response.data.success) {
        setRequests(response.data.requests);
      }
    } catch (error) {
      console.error('Error fetching requests:', error);
      toast.error('Failed to fetch requests');
    }
  };

  const handleRespond = async (e) => {
    e.preventDefault();
    
    if (!adminResponse.trim()) {
      toast.error('Please enter a response');
      return;
    }

    try {
      const response = await respondToRequestApi(selectedRequest.id, {
        status,
        adminResponse
      });
      
      if (response.data.success) {
        toast.success('Response sent successfully!');
        setAdminResponse('');
        setStatus('pending');
        setSelectedRequest(null);
        fetchRequests();
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to send response');
    }
  };

  const testTable = async () => {
    try {
      const response = await testRequestsApi();
      console.log('Test response:', response.data);
      toast.success(`Table test: ${response.data.message}, Count: ${response.data.count}`);
    } catch (error) {
      console.error('Test error:', error);
      toast.error('Table test failed');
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
    <div className="flex min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-red-100 text-gray-800">
      {/* Sidebar */}
      <Adminsidebar />

      {/* Main Content */}
      <div className="flex-1 p-8">
        <h1 className="text-4xl font-bold mb-8">📝 User Requests</h1>
        
        {/* Test Button */}
        <div className="mb-4">
          <button
            onClick={testTable}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Test Table
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Requests List */}
          <div>
            <h2 className="text-2xl font-semibold mb-4">All Requests</h2>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {requests.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <p>No requests found.</p>
                </div>
              ) : (
                requests.map((request) => (
                  <div 
                    key={request.id} 
                    className={`bg-white p-4 rounded-lg shadow cursor-pointer transition hover:shadow-lg ${
                      selectedRequest?.id === request.id ? 'ring-2 ring-purple-500' : ''
                    }`}
                    onClick={() => setSelectedRequest(request)}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-lg">{request.subject}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}>
                        {getStatusText(request.status)}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{request.message.substring(0, 100)}...</p>
                    <div className="text-xs text-gray-500">
                      <p>From: {request.userName} ({request.userEmail})</p>
                      <p>Date: {new Date(request.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Response Form */}
          <div>
            <h2 className="text-2xl font-semibold mb-4">Respond to Request</h2>
            {selectedRequest ? (
              <div className="bg-white p-6 rounded-lg shadow">
                <div className="mb-4">
                  <h3 className="font-semibold text-lg mb-2">{selectedRequest.subject}</h3>
                  <p className="text-gray-600 mb-4">{selectedRequest.message}</p>
                  <div className="text-sm text-gray-500">
                    <p>From: {selectedRequest.userName} ({selectedRequest.userEmail})</p>
                    <p>Date: {new Date(selectedRequest.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>

                {selectedRequest.adminResponse && (
                  <div className="bg-blue-50 p-4 rounded-lg mb-4">
                    <h4 className="font-semibold text-blue-800 mb-2">Previous Response</h4>
                    <p className="text-blue-700">{selectedRequest.adminResponse}</p>
                  </div>
                )}

                <form onSubmit={handleRespond} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Status</label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    >
                      <option value="pending">Pending</option>
                      <option value="approved">Approved</option>
                      <option value="rejected">Rejected</option>
                      <option value="in_progress">In Progress</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Response</label>
                    <textarea
                      value={adminResponse}
                      onChange={(e) => setAdminResponse(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                      rows="4"
                      placeholder="Enter your response..."
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition duration-300"
                  >
                    Send Response
                  </button>
                </form>
              </div>
            ) : (
              <div className="bg-white p-6 rounded-lg shadow text-center text-gray-500">
                <p>Select a request to respond</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminRequest; 