import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ActivityCalendar from 'react-activity-calendar';
import { HiOutlineChevronRight } from 'react-icons/hi2';
import { useAuth } from '../context/AuthContext.jsx';

// 1. DUMMY DATA: Later, we'll fetch this from your database.
const activityData = [
  { date: '2025-01-01', count: 1, level: 1 },
  { date: '2025-01-02', count: 3, level: 2 },
  { date: '2025-01-03', count: 5, level: 3 },
  // ... more data
  { date: '2025-10-31', count: 2, level: 2 },
];

export default function ProfilePage() {
  const { currentUser } = useAuth();
  const { logout } = useAuth();
  const navigate = useNavigate();

  const username = currentUser?.username || 'Unnamed';
  const description = currentUser?.description || 'No description provided.';

  return (
    <div className="p-4">
      <div className="max-w-4xl mx-auto">
      {/* --- Profile Header --- */}
      <div className="flex items-center space-x-4 mb-6">
        <img
          src="https://via.placeholder.com/80" // Placeholder image
          alt="Profile"
          className="w-20 h-20 rounded-full bg-gray-200"
        />
        <div>
          <h1 className="text-2xl font-bold">{username}</h1>
          <p className="text-gray-600">{description}</p>
        </div>
        {/* Logout button on the right of the header */}
        <div className="ml-auto">
          <button
            onClick={() => {
              logout();
              navigate('/');
            }}
            className="px-3 py-2 rounded-md bg-red-600 text-white hover:bg-red-700"
          >
            Logout
          </button>
        </div>
      </div>

  </div>

  {/* --- Streak Calendar --- */}
  <div className="mb-8">
        <h2 className="text-xl font-semibold mb-2">My Activity</h2>
        <ActivityCalendar
          data={activityData}
          colorScheme="light"
          blockSize={12}
          blockMargin={4}
          fontSize={14}
        />
      </div>

  {/* --- Navigation Links --- */}
  <div className="space-y-3">
        <h2 className="text-xl font-semibold">My Dashboard</h2>
        
        {/* Link to Projects */}
        <Link 
          to="/projects" 
          className="flex items-center justify-between p-4 bg-white rounded-lg shadow border border-gray-100"
        >
          <span className="font-medium">My Projects</span>
          <HiOutlineChevronRight size={20} className="text-gray-400" />
        </Link>
        
        {/* Link to Resumes */}
        <Link 
          to="/resumes" 
          className="flex items-center justify-between p-4 bg-white rounded-lg shadow border border-gray-100"
        >
          <span className="font-medium">My Resumes</span>
          <HiOutlineChevronRight size={20} className="text-gray-400" />
        </Link>

        {/* You can add more links here later (e.g., Settings) */}
      </div>
    </div>
  );
}