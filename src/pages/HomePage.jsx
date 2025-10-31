import { useTheme } from '../context/ThemeContext.jsx'; // Import useTheme hook
import { Link } from 'react-router-dom';

export default function HomePage() {
  const { theme, toggleTheme } = useTheme(); // Use the hook

  // Hero styles matching the screenshot vibe
  const darkGradient = "bg-gradient-to-br from-purple-700 via-indigo-800 to-blue-900";
  const lightGradient = "bg-gradient-to-br from-blue-300 via-indigo-300 to-purple-300";

  return (
    <div className={`min-h-screen flex items-center justify-center p-4 text-white font-inter ${theme === 'dark' ? darkGradient : lightGradient}`}>
      <div className="text-center max-w-4xl">
        <h1 className="text-6xl md:text-8xl font-extrabold font-outfit mb-6 tracking-tight" style={{background: 'linear-gradient(90deg,#ff6fa3,#8b5cf6)', WebkitBackgroundClip:'text', color:'transparent'}}>
          Academic Tracker
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-white/90">
          Revolutionizing academic progress with social insights.
        </p>

        <div className="cta-group">
          <Link to="/signup" className="btn-primary">
            Get Started
          </Link>
          <Link to="/login" className="btn-outline">
            Login
          </Link>
        </div>

        <div className="mt-8">
          <button onClick={toggleTheme} className="px-4 py-2 rounded-md bg-white/20">Toggle Theme</button>
        </div>
      </div>
    </div>
  );
}