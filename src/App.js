import React from 'react';
import './App.css';

// Import icons from the 'react-icons' library
import { FaStar, FaRegCommentDots } from 'react-icons/fa';
import { IoHome, IoCalendarClearOutline, IoStarOutline, IoPersonOutline } from 'react-icons/io5';

// 1. --- Mock Data ---
// This data simulates what you might get from an API
const userData = [
  {
    id: 1,
    name: 'Vishal',
    handle: '@vishvish0610',
    tasks: ['finished ch1', 'mpmc lab rec'],
    stats: { w: 96, m: 10, y: 2 },
    comment: "@shriK8 YOU DIDN'T FINISH CH2 AI?..."
  },
  {
    id: 2,
    name: 'Shivaanee',
    handle: '@shiv1112',
    tasks: ['mpmc ch2 prep', 'pr for xxx repo'],
    stats: { w: 86, m: 20, y: 1 },
    comment: 'No Comments'
  },
  {
    id: 3,
    name: 'Thiru',
    handle: '@thiru.ra3006',
    tasks: ['ai ch2', 'video edit'],
    stats: { w: 65, m: 25, y: 8 },
    comment: 'No Comments' // Assuming no comments as it's empty in the image
  }
];

// 2. --- Header Component ---
const Header = () => {
  return (
    <header className="app-header">
      <h1>hi shrika!</h1>
      <p>What have you planned for today?</p>
    </header>
  );
};

// 3. --- UserCard Component ---
// This is a reusable component for each person in the list
const UserCard = ({ user }) => {
  // Conditionally render the comment to handle "No Comments" differently
  const hasComment = user.comment && user.comment !== 'No Comments';

  return (
    <div className="user-card">
      <div className="card-header">
        <FaStar className="star-icon" />
        <div className="user-info">
          <h3>{user.name}</h3>
          <span>{user.handle}</span>
        </div>
      </div>
      
      <div className="card-body">
        <div className="tasks">
          <h4>Things done today:</h4>
          <ul>
            {user.tasks.map((task, index) => (
              <li key={index}>{task}</li>
            ))}
          </ul>
        </div>
        <div className="stats">
          <p>w : <span>{user.stats.w}%</span></p>
          <p>M : <span>{user.stats.m}%</span></p>
          <p>Y : <span>{user.stats.y}%</span></p>
        </div>
      </div>
      
      <div className="card-footer">
        <FaRegCommentDots className="comment-icon" />
        <span className={hasComment ? 'comment-text' : 'comment-text no-comment'}>
          {user.comment}
        </span>
      </div>
    </div>
  );
};

// 4. --- BottomNav Component ---
const BottomNav = () => {
  return (
    <nav className="bottom-nav">
      {/* The 'active' class highlights the current tab */}
      <button className="nav-button active">
        <IoHome />
      </button>
      <button className="nav-button">
        <IoCalendarClearOutline />
      </button>
      <button className="nav-button">
        <IoStarOutline />
      </button>
      <button className="nav-button">
        <IoPersonOutline />
      </button>
    </nav>
  );
};

// 5. --- Main App Component ---
// This component puts everything together
function App() {
  return (
    <div className="app-shell">
      <div className="app-container">
        <Header />
        <main className="user-list">
          {userData.map(user => (
            <UserCard key={user.id} user={user} />
          ))}
        </main>
        <BottomNav />
      </div>
    </div>
  );
}

export default App;