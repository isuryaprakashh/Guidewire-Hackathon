import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Shield, Menu, X, Sun, Moon } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [user, setUser] = useState(null);
  const location = useLocation();

  const [isDarkMode, setIsDarkMode] = useState(
    localStorage.getItem('theme') === 'dark' || 
    (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)
  );

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const storedUser = localStorage.getItem('gigshield_user');
    setUser(storedUser ? JSON.parse(storedUser) : null);
    setMobileOpen(false);
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem('gigshield_token');
    localStorage.removeItem('gigshield_user');
    localStorage.removeItem('gigshield_premium');
    setUser(null);
    window.location.href = '/login';
  };

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const isActive = (path) => location.pathname === path;

  return (
    <nav className={`fixed w-full top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 dark:bg-surface-950/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 shadow-sm' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-cyan-400 flex items-center justify-center text-white shadow-md shadow-brand-500/20 group-hover:shadow-glow transition-all">
              <Shield size={22} className="text-white" />
            </div>
            <span className="font-heading font-bold text-xl text-slate-800 dark:text-white tracking-tight">
              GigShield<span className="text-brand-600 dark:text-brand-400">AI</span>
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className={`text-sm font-medium transition-colors hover:text-brand-600 dark:hover:text-brand-400 ${isActive('/') ? 'text-brand-600 dark:text-brand-400' : 'text-slate-600 dark:text-slate-300'}`}>Home</Link>
            
            {user?.role === 'worker' && (
              <>
                <Link to="/dashboard" className={`text-sm font-medium transition-colors hover:text-brand-600 dark:hover:text-brand-400 ${isActive('/dashboard') ? 'text-brand-600 dark:text-brand-400' : 'text-slate-600 dark:text-slate-300'}`}>Dashboard</Link>
                <Link to="/premium" className={`text-sm font-medium transition-colors hover:text-brand-600 dark:hover:text-brand-400 ${isActive('/premium') ? 'text-brand-600 dark:text-brand-400' : 'text-slate-600 dark:text-slate-300'}`}>Premium</Link>
                <Link to="/claims" className={`text-sm font-medium transition-colors hover:text-brand-600 dark:hover:text-brand-400 ${isActive('/claims') ? 'text-brand-600 dark:text-brand-400' : 'text-slate-600 dark:text-slate-300'}`}>Claims</Link>
              </>
            )}

            {user?.role === 'admin' && (
              <Link to="/admin" className={`text-sm font-medium transition-colors hover:text-brand-600 dark:hover:text-brand-400 ${isActive('/admin') ? 'text-brand-600 dark:text-brand-400' : 'text-slate-600 dark:text-slate-300'}`}>Admin Panel</Link>
            )}
          </div>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-4">
            {/* Theme Toggle */}
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)} 
              className="p-2.5 rounded-full text-slate-500 bg-slate-100 hover:bg-slate-200 dark:text-slate-400 dark:bg-surface-900 dark:hover:bg-slate-800 transition-colors"
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {user ? (
              <div className="flex items-center gap-4">
                <span className="text-sm text-slate-500 dark:text-slate-400">
                  Hi, <strong className="text-slate-900 dark:text-white font-semibold">{user.name.split(' ')[0]}</strong>
                </span>
                <button onClick={handleLogout} className="px-5 py-2.5 rounded-full border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium hover:bg-slate-50 dark:hover:bg-surface-900 transition-all">
                  Log Out
                </button>
              </div>
            ) : (
              <>
                <Link to="/login" className="px-5 py-2.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Log In</Link>
                <Link to="/register" className="px-6 py-2.5 rounded-full bg-brand-600 hover:bg-brand-700 text-white text-sm font-medium shadow-md shadow-brand-500/20 transition-all hover:-translate-y-0.5">
                  Get Covered
                </Link>
              </>
            )}
          </div>

          <button className="md:hidden p-2 text-slate-600 dark:text-slate-300" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white dark:bg-surface-950 border-t border-slate-100 dark:border-slate-800 px-4 pt-2 pb-6 shadow-lg">
          <div className="flex flex-col space-y-4 mt-4">
            <Link to="/" onClick={() => setMobileOpen(false)} className="text-sm font-medium text-slate-700 dark:text-slate-300">Home</Link>
            
            {user?.role === 'worker' && (
              <>
                <Link to="/dashboard" onClick={() => setMobileOpen(false)} className="text-sm font-medium text-slate-700 dark:text-slate-300">Dashboard</Link>
                <Link to="/premium" onClick={() => setMobileOpen(false)} className="text-sm font-medium text-slate-700 dark:text-slate-300">Premium</Link>
                <Link to="/claims" onClick={() => setMobileOpen(false)} className="text-sm font-medium text-slate-700 dark:text-slate-300">Claims</Link>
              </>
            )}

            {user?.role === 'admin' && (
              <Link to="/admin" onClick={() => setMobileOpen(false)} className="text-sm font-medium text-slate-700 dark:text-slate-300">Admin Panel</Link>
            )}
            <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-4 mt-2">
              <button 
                onClick={() => setIsDarkMode(!isDarkMode)} 
                className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400"
              >
                {isDarkMode ? <><Sun size={18} /> Light Mode</> : <><Moon size={18} /> Dark Mode</>}
              </button>
            </div>

            <div className="flex flex-col gap-3 mt-4">
              {user ? (
                <button onClick={handleLogout} className="w-full px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium text-center">
                  Log Out
                </button>
              ) : (
                <>
                  <Link to="/login" onClick={() => setMobileOpen(false)} className="w-full px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium text-center">Log In</Link>
                  <Link to="/register" onClick={() => setMobileOpen(false)} className="w-full px-5 py-2.5 rounded-xl bg-brand-600 text-white text-sm font-medium text-center">Get Covered</Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
