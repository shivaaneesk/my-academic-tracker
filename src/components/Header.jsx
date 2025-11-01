import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext.jsx';
import { HiSun, HiMoon } from 'react-icons/hi2';

export default function Header({ authenticated = false }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="w-full px-6 py-4 flex items-center">
      <div className="flex items-center">
        {/* Small circular gradient logo (no text) */}
        <Link to="/" aria-label="Home" className="block w-10 h-10 rounded-full bg-gradient-to-r from-pink-500 to-violet-500 shadow-md" />
      </div>

      <nav className="ml-auto flex items-center space-x-4">
        {!authenticated && (
          <>
            <Link to="/" className="text-white/90 hover:text-white">Home</Link>
            <Link to="/login" className="text-white/80 hover:text-white">Login</Link>
            <Link to="/signup" className="px-3 py-2 bg-pink-500 rounded-full text-white font-bold hover:opacity-95">Register</Link>
          </>
        )}

        <button onClick={toggleTheme} aria-label="Toggle theme" className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white">
          {theme === 'dark' ? <HiSun size={18} /> : <HiMoon size={18} />}
        </button>
      </nav>
    </header>
  );
}
