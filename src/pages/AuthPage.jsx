import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext.jsx'; // Needed for theme-aware elements
import { HiSun, HiMoon } from 'react-icons/hi2';
import Header from '../components/Header.jsx';

export default function AuthPage() {
  const { theme, toggleTheme } = useTheme(); // To potentially use theme later, if needed

  // Tailwind's gradient classes. The 'from', 'via', 'to' colors define the gradient.
  // We can adjust these to match your image exactly.
  const gradientClass = "bg-gradient-to-br from-purple-700 via-indigo-800 to-blue-900"; 
  const lightGradientClass = "bg-gradient-to-br from-blue-300 via-indigo-300 to-purple-300"; // Lighter gradient for light mode if desired

  return (
    <div 
      className={`min-h-screen flex flex-col items-center justify-center p-4 text-white font-inter 
                  ${theme === 'dark' ? gradientClass : lightGradientClass}`}
      style={{ 
        // Optional: for a more specific blend, but Tailwind's classes are powerful
        // background: 'linear-gradient(135deg, #6A1B9A, #4A148C, #1A237E)', 
      }}
    >
      <Header authenticated={false} />

      <div className="text-center mt-8">
        <h1 className="text-5xl md:text-6xl font-extrabold font-outfit mb-4 drop-shadow-lg">
          Academic Tracker
        </h1>
        <p className="text-lg md:text-xl mb-8 max-w-md mx-auto">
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
      </div>
    </div>
  );
}