import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Shield, ArrowRight, Mail, Lock, AlertCircle } from 'lucide-react';
const API_URL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' ? 'http://localhost:5000/api' : 'https://guidewire-hackathon.onrender.com/api';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!data.success) {
        setError(data.message || 'Login failed');
        setLoading(false);
        return;
      }
      localStorage.setItem('gigshield_token', data.token);
      localStorage.setItem('gigshield_user', JSON.stringify(data.user));
      localStorage.setItem('gigshield_premium', JSON.stringify(data.premium));
      navigate('/dashboard');
    } catch (err) {
      setError('Server error. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen pt-24 pb-12 bg-slate-50 dark:bg-surface-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 animate-fade-in relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-brand-500/10 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none"></div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 flex items-center justify-center text-white shadow-xl shadow-brand-500/20">
            <Shield size={32} />
          </div>
        </div>
        <h2 className="text-center text-3xl font-heading font-bold text-slate-900 dark:text-white mb-2">Welcome back</h2>
        <p className="text-center text-sm text-slate-500 dark:text-slate-400">Log in to your GigShield AI account</p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="bg-white dark:bg-surface-900 py-8 px-4 shadow-xl border border-slate-200 dark:border-slate-800 sm:rounded-2xl sm:px-10">
          <form className="space-y-6" onSubmit={handleLogin}>
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2 flex items-center gap-1.5">
                <Mail size={16} className="text-slate-400" /> Email Address
              </label>
              <input 
                className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-surface-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-all placeholder:text-slate-400" 
                name="email" type="email" value={form.email} onChange={handleChange} placeholder="ravi@example.com" required 
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2 flex items-center gap-1.5">
                <Lock size={16} className="text-slate-400" /> Password
              </label>
              <input 
                className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-surface-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-all placeholder:text-slate-400" 
                name="password" type="password" value={form.password} onChange={handleChange} placeholder="Enter your password" required 
              />
            </div>

            {error && (
              <div className="p-3 rounded-lg bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 text-red-600 dark:text-red-400 text-sm flex items-center gap-2">
                <AlertCircle size={16} className="shrink-0" /> {error}
              </div>
            )}

            <button type="submit" className="w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-xl shadow-md shadow-brand-500/20 text-sm font-bold text-white bg-brand-600 hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-500 transition-colors" disabled={loading}>
              {loading ? 'Logging in...' : 'Log In'} {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 text-center space-y-4">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Don't have an account? <Link to="/register" className="font-semibold text-brand-600 hover:text-brand-500 dark:text-brand-400">Get covered now</Link>
            </p>
            <p>
              <Link to="/admin" className="text-sm font-medium text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">Admin Login →</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
