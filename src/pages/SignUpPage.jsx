import { Link, useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useState } from 'react';
import { useToast } from '../context/ToastContext.jsx';

export default function SignUpPage() {
  const { theme } = useTheme();
  const { signUp } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '', username: '', description: '' });
  const [error, setError] = useState('');

  // Re-usable gradient classes
  const darkGradient = "bg-gradient-to-br from-purple-700 via-indigo-800 to-blue-900";
  const lightGradient = "bg-gradient-to-br from-blue-300 via-indigo-300 to-purple-300";

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const { email, password, username } = form;
    if (!email || !password || !username) {
      setError('Please fill email, password and username');
      return;
    }
    const res = signUp(form);
    if (!res.success) {
      setError(res.message || 'Failed to sign up');
      return;
    }
    // On success show toast and navigate to posts
    addToast({ title: 'Account created', message: `Welcome ${form.username}`, type: 'info' });
    navigate('/posts');
  };

  return (
    <div 
      className={`min-h-screen flex flex-col items-center justify-center p-4 text-white font-inter 
                  ${theme === 'dark' ? darkGradient : lightGradient}`}
    >
  <div className="w-full max-w-md mx-auto bg-white/10 p-6 rounded-xl backdrop-blur-md">
        <h1 className="text-3xl font-bold font-outfit mb-4">Create an account</h1>
        {error && <div className="text-sm text-red-300 mb-3">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="form-group">
            <label className="block text-sm mb-1">Username</label>
            <input name="username" value={form.username} onChange={handleChange} className="input" />
          </div>
          <div className="form-group">
            <label className="block text-sm mb-1">Email</label>
            <input name="email" type="email" value={form.email} onChange={handleChange} className="input" />
          </div>
          <div className="form-group">
            <label className="block text-sm mb-1">Password</label>
            <input name="password" type="password" value={form.password} onChange={handleChange} className="input" />
          </div>
          <div className="form-group">
            <label className="block text-sm mb-1">Short description</label>
            <textarea name="description" value={form.description} onChange={handleChange} className="input" rows={3} />
          </div>
          <div className="text-center">
            <button type="submit" className="btn-primary">Sign up</button>
          </div>
        </form>

        <div className="text-center mt-4">
          <p className="text-sm">
            Already have an account? <Link to="/login" className="font-bold underline">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}