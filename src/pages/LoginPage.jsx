import { Link, useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext.jsx'; // We'll use this for the inputs
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { useState } from 'react';

export default function LoginPage() {
  const { theme } = useTheme();
  const { login } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  // Re-usable gradient classes from your AuthPage
  const darkGradient = "bg-gradient-to-br from-purple-700 via-indigo-800 to-blue-900";
  const lightGradient = "bg-gradient-to-br from-blue-300 via-indigo-300 to-purple-300";
  
  // Dynamic styles for inputs based on theme
  const inputStyle = "w-full px-4 py-3 rounded-lg bg-white/20 dark:bg-black/20 border border-white/30 text-white placeholder-gray-200 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500";

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const res = login(form);
    if (!res.success) {
      setError(res.message || 'Login failed');
      return;
    }
    addToast({ title: 'Signed in', message: `Welcome back!`, type: 'info' });
    navigate('/posts');
  };

  return (
    <div 
      className={`min-h-screen flex flex-col items-center justify-center p-4 text-white font-inter 
                  ${theme === 'dark' ? darkGradient : lightGradient}`}
    >
  <div className="w-full max-w-md mx-auto">
        
        {/* --- Header --- */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold font-outfit mb-2 drop-shadow-lg">
            Welcome Back!
          </h1>
          <p className="text-lg text-white/80">
            Let's get you on track.
          </p>
        </div>

        {/* --- Login Form --- */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <div className="text-sm text-red-300">{error}</div>}
          <div className="form-group">
            <label htmlFor="email" className="block text-sm font-medium mb-1 text-white/90">
              Email
            </label>
            <input 
              type="email" 
              id="email" 
              name="email"
              placeholder="you@example.com"
              className="input"
              value={form.email}
              onChange={handleChange}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password" className="block text-sm font-medium mb-1 text-white/90">
              Password
            </label>
            <input 
              type="password" 
              id="password" 
              name="password"
              placeholder="••••••••"
              className="input"
              value={form.password}
              onChange={handleChange}
            />
          </div>

          <div className="text-center">
            <button type="submit" className="btn-primary">Login</button>
          </div>
        </form>

        {/* --- Footer Link --- */}
        <div className="text-center mt-6">
          <p className="text-sm text-white/80">
            Don't have an account?{' '}
            <Link to="/signup" className="font-bold text-white hover:underline">
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}