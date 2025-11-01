import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import GoalPage from './pages/GoalPage.jsx';
import StatsPage from './pages/StatsPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import BottomNav from './components/BottomNav.jsx';
import ProjectsPage from './pages/ProjectsPage.jsx';
import ResumePage from './pages/ResumePage.jsx';
import PostsPage from './pages/PostsPage.jsx';

// 1. Import your auth pages
import AuthPage from './pages/AuthPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import SignUpPage from './pages/SignUpPage.jsx';
import { useAuth } from './context/AuthContext.jsx';
import Header from './components/Header.jsx';

function App() {
  // Use auth state from context
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      // When not authenticated, show the Auth, Login, and Sign Up pages
      <Routes>
        <Route path="/" element={<AuthPage />} /> {/* Welcome Page */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        {/* We can add a "catch-all" to redirect to the welcome page */}
        <Route path="/*" element={<AuthPage />} />
      </Routes>
    );
  }

  return (
    // When authenticated, show the main app with bottom nav
    <div className="pb-16 min-h-screen bg-transparent text-gray-900 dark:text-gray-100">
      {/* Authenticated header to match screenshot */}
      <Header authenticated={true} />
      <main className="pt-8 page-content">
        <div className="max-w-7xl mx-auto">
          <Routes>
            {/* Default authenticated landing: Posts */}
            <Route path="/" element={<PostsPage />} />
            <Route path="/posts" element={<PostsPage />} />
            <Route path="/goals" element={<GoalPage />} />
            <Route path="/stats" element={<StatsPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/resumes" element={<ResumePage />} />
            {/* Catch-all -> posts */}
            <Route path="/*" element={<PostsPage />} />
          </Routes>
        </div>
      </main>
      <BottomNav />
    </div>
  )
}

export default App