import { useState, useEffect } from 'react';
import { Shield, CloudRain, Thermometer, Wind, TrendingUp, AlertTriangle, CheckCircle, Clock, IndianRupee, MapPin, Star } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { API_URL } from '../config';

// Base mock data for structural purposes, but we will scale it dynamically
const baseEarningsData = [
  { week: 'W1', earnings: 6.2, protected: 1.8 },
  { week: 'W2', earnings: 5.8, protected: 0 },
  { week: 'W3', earnings: 4.1, protected: 2.4 },
  { week: 'W4', earnings: 7.0, protected: 0 },
  { week: 'W5', earnings: 3.2, protected: 3.8 },
  { week: 'W6', earnings: 6.5, protected: 0.8 },
  { week: 'W7', earnings: 5.9, protected: 0 },
  { week: 'W8', earnings: 4.8, protected: 1.2 },
];

const defaultWeatherForecast = [
  { day: 'Mon', temp: 32, rain: 10, aqi: 120, status: 'clear' },
  { day: 'Tue', temp: 31, rain: 20, aqi: 145, status: 'clear' },
  { day: 'Wed', temp: 29, rain: 85, aqi: 160, status: 'rain' },
  { day: 'Thu', temp: 27, rain: 95, aqi: 180, status: 'storm' },
  { day: 'Fri', temp: 30, rain: 40, aqi: 130, status: 'cloudy' },
  { day: 'Sat', temp: 33, rain: 5, aqi: 100, status: 'clear' },
  { day: 'Sun', temp: 34, rain: 0, aqi: 90, status: 'clear' },
];

const recentActivity = [
  { id: 1, type: 'payout', text: 'Auto-payout: Heavy rainfall (Zone: Andheri)', amount: '+₹600', time: '2 hours ago', icon: '💰' },
  { id: 2, type: 'renewal', text: 'Weekly policy renewed automatically', amount: '-₹129', time: '3 days ago', icon: '🔄' },
  { id: 3, type: 'payout', text: 'Auto-payout: AQI exceeded 400 (4+ hrs)', amount: '+₹480', time: '1 week ago', icon: '💰' },
  { id: 4, type: 'trust', text: 'Trust score increased to 74', amount: '', time: '1 week ago', icon: '⭐' },
];

export default function Dashboard() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [user, setUser] = useState(null);
  const [premium, setPremium] = useState(null);
  const [forecast, setForecast] = useState(defaultWeatherForecast);

  useEffect(() => {
    // Load logged-in user data
    const savedUser = localStorage.getItem('gigshield_user');
    const savedPremium = localStorage.getItem('gigshield_premium');
    let userZone = '400053';
    
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      setUser(parsedUser);
      userZone = parsedUser.zone || '400053';
    }
    if (savedPremium) setPremium(JSON.parse(savedPremium));

    // Fetch predictive weather forecast
    const fetchForecast = async () => {
      try {
        const res = await fetch(`${API_URL}/weather/${userZone}/forecast`);
        const data = await res.json();
        if (data.success && data.forecast) {
          setForecast(data.forecast);
        }
      } catch (err) {
        console.error('Failed to fetch forecast');
      }
    };
    fetchForecast();

    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const getWeatherIcon = (status) => {
    switch (status) {
      case 'clear': return '☀️';
      case 'cloudy': return '⛅';
      case 'rain': return '🌧️';
      case 'storm': return '⛈️';
      default: return '☀️';
    }
  };

  const formatZone = (zoneStr) => {
    if (!zoneStr) return 'Andheri East (400053)';
    const pincodeMap = {
      '400053': 'Andheri East', '400050': 'Bandra West', '110001': 'Connaught Place',
      '122001': 'Gurugram', '560034': 'Koramangala', '560102': 'HSR Layout',
      '600017': 'T. Nagar', '411057': 'Hinjewadi'
    };
    return pincodeMap[zoneStr] ? `${pincodeMap[zoneStr]} (${zoneStr})` : zoneStr;
  };

  const isCovered = user?.totalEarningsProtected > 0;
  
  // Scale earnings chart based on user's actual daily earning
  const avgEarning = user?.avgDailyEarning || 1000;
  const earningsData = baseEarningsData.map(d => ({
    week: d.week,
    earnings: Math.round(d.earnings * avgEarning),
    protected: Math.round(d.protected * avgEarning)
  }));

  // Dynamic Recent Activity
  const dynamicActivity = isCovered ? [
    { id: 1, type: 'renewal', text: 'Razorpay Subscription Activated', amount: `-₹${premium?.weeklyPremium || 129}`, time: 'Just now', icon: '💳' },
    { id: 2, type: 'trust', text: `Trust score updated to ${user?.trustScore || 50}`, amount: '', time: 'Just now', icon: '⭐' }
  ] : [
    { id: 1, type: 'alert', text: 'Your account is pending premium payment.', amount: '', time: 'Now', icon: '⚠️' }
  ];

  const [isVerifying, setIsVerifying] = useState(false);
  const [hasVerified, setHasVerified] = useState(false);

  const handleVerify = () => {
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      setHasVerified(true);
      // Simulate trust score increase
      if (user) {
        const newUser = { ...user, trustScore: Math.min(100, (user.trustScore || 74) + 1) };
        setUser(newUser);
        localStorage.setItem('gigshield_user', JSON.stringify(newUser));
      }
    }, 1500);
  };

  const showVerificationPrompt = forecast.some(d => d.rain > 80 && d.day === 'Wed'); // Simulated threshold for today

  return (
    <div className="min-h-screen pt-24 pb-12 bg-slate-50 dark:bg-surface-950 animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header  */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-1">
              Good {currentTime.getHours() < 12 ? 'Morning' : currentTime.getHours() < 17 ? 'Afternoon' : 'Evening'}, {user ? user.name.split(' ')[0] : 'Ravi'} <span className="inline-block hover:animate-wobble">👋</span>
            </h1>
            <p className="text-slate-500 dark:text-slate-400">
              Your income protection is <span className={`font-semibold ${isCovered ? "text-brand-500" : "text-red-500"}`}>{isCovered ? 'active' : 'inactive'}</span>
            </p>
          </div>
          <div className="flex items-center gap-4 bg-white dark:bg-surface-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${isCovered ? 'bg-green-50 text-green-500 dark:bg-green-500/10' : 'bg-red-50 text-red-500 dark:bg-red-500/10'}`}>
              <Shield size={24} />
            </div>
            <div>
              <span className={`block text-xs font-bold px-2 py-0.5 rounded uppercase w-max mb-1 ${isCovered ? 'bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400'}`}>
                {isCovered ? 'COVERED' : 'NOT COVERED'}
              </span>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Week of Mar 17-23</p>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6">
          <div className="glass-card p-6 flex flex-col justify-between hover:-translate-y-1 transition-transform">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center text-emerald-500 mb-4">
              <IndianRupee size={22} />
            </div>
            <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">₹{user?.totalEarningsProtected?.toLocaleString() || '8,900'}</div>
            <div className="text-sm font-medium text-slate-500 dark:text-slate-400">Total Earnings Protected</div>
          </div>
          
          <div className="glass-card p-6 flex flex-col justify-between hover:-translate-y-1 transition-transform">
            <div className="w-12 h-12 rounded-xl bg-brand-50 dark:bg-brand-500/10 flex items-center justify-center text-brand-500 mb-4">
              <Shield size={22} />
            </div>
            <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">₹{premium?.weeklyCoverage?.toLocaleString() || '4,200'}</div>
            <div className="text-sm font-medium text-slate-500 dark:text-slate-400">This Week's Coverage</div>
          </div>
          
          <div className="glass-card p-6 flex flex-col justify-between hover:-translate-y-1 transition-transform">
            <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-500/10 flex items-center justify-center text-amber-500 mb-4">
              <TrendingUp size={22} />
            </div>
            <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">₹{premium?.weeklyPremium || '129'}</div>
            <div className="text-sm font-medium text-slate-500 dark:text-slate-400">Weekly Premium</div>
          </div>
          
          <div className="glass-card p-6 flex flex-col justify-between hover:-translate-y-1 transition-transform">
            <div className="w-12 h-12 rounded-xl bg-purple-50 dark:bg-purple-500/10 flex items-center justify-center text-purple-500 mb-4">
              <Star size={22} />
            </div>
            <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">{user?.trustScore || '74'}<span className="text-sm text-slate-400 font-normal">/100</span></div>
            <div className="text-sm font-medium text-slate-500 dark:text-slate-400">Trust Score</div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Column */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Earnings Chart */}
            <div className="glass-card p-6 flex flex-col">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">📊 Earnings & Protection</h3>
                <span className="px-2.5 py-1 rounded bg-slate-100 dark:bg-surface-950 text-slate-600 dark:text-slate-300 text-xs font-semibold">Last 8 Weeks</span>
              </div>
              <div className="h-[280px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={earningsData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorEarnings" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorProtected" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-grid, rgba(148, 163, 184, 0.1))" />
                    <XAxis dataKey="week" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `₹${val}`} />
                    <Tooltip
                      contentStyle={{ background: '#0f172a', border: 'none', borderRadius: '12px', color: '#f1f5f9', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.2)' }}
                      itemStyle={{ color: '#f8fafc' }}
                      formatter={(value) => [`₹${value}`, '']}
                    />
                    <Area type="monotone" dataKey="earnings" stroke="#6366f1" fill="url(#colorEarnings)" strokeWidth={3} name="Actual Earnings" />
                    <Area type="monotone" dataKey="protected" stroke="#10b981" fill="url(#colorProtected)" strokeWidth={3} name="Income Protected" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Community Consensus Widget (New for Phase 2) */}
            <div className="glass-card p-6 border-l-4 border-brand-500 overflow-hidden relative">
              <div className="absolute -right-6 -top-6 w-32 h-32 bg-brand-500/5 rounded-full blur-3xl"></div>
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Users size={18} className="text-brand-500" />
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">Community Consensus</h3>
                    <span className="animate-pulse flex h-2 w-2 rounded-full bg-emerald-500"></span>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-md">
                    Our "Human Sensor Network" is active. There are <strong className="text-brand-600 dark:text-brand-400">128 active workers</strong> in your zone providing ground-truth data.
                  </p>
                </div>

                <div className="shrink-0 w-full md:w-auto">
                  {hasVerified ? (
                    <div className="flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold border border-emerald-100 dark:border-emerald-500/20">
                      <CheckCircle size={18} /> Verified 
                    </div>
                  ) : (
                    <button 
                      onClick={handleVerify}
                      disabled={isVerifying || !showVerificationPrompt}
                      className={`group relative overflow-hidden flex items-center justify-center gap-3 px-8 py-3 rounded-xl font-bold transition-all ${showVerificationPrompt ? 'bg-brand-600 text-white hover:bg-brand-700 shadow-lg shadow-brand-500/20' : 'bg-slate-100 text-slate-400 dark:bg-surface-800 cursor-not-allowed border border-slate-200 dark:border-slate-800'}`}
                    >
                      {isVerifying ? (
                        <>
                          <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          Reporting...
                        </>
                      ) : (
                        <>
                          <Activity size={18} className={showVerificationPrompt ? 'animate-pulse' : ''} />
                          Report Status
                        </>
                      )}
                      {!showVerificationPrompt && (
                        <div className="absolute inset-0 flex items-center justify-center bg-slate-100 dark:bg-surface-800 opacity-0 group-hover:opacity-100 transition-opacity">
                          <span className="text-[10px] uppercase">Wait for disruption</span>
                        </div>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Predictive Weather Forecast */}
            <div className="glass-card p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">🌦️ Predictive Outlook — <span className="text-brand-500">{user ? formatZone(user.zone) : 'Andheri (400053)'}</span></h3>
                {forecast.some(d => d.status === 'storm') && (
                  <span className="px-2.5 py-1 rounded bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400 text-xs font-bold animate-pulse">
                    ⚠️ Storm Warning
                  </span>
                )}
              </div>
              
              <div className="grid grid-cols-7 gap-2">
                {forecast.map((day, idx) => (
                  <div key={idx} className={`flex flex-col items-center bg-slate-50 dark:bg-surface-950 rounded-xl p-3 border hover:border-brand-500 transition-colors ${day.status === 'storm' ? 'border-red-200 dark:border-red-500/30 shadow-[inset_0_0_15px_rgba(239,68,68,0.1)]' : 'border-slate-200 dark:border-slate-800'}`}>
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-2">{day.day}</span>
                    <span className="text-2xl mb-2">{getWeatherIcon(day.status)}</span>
                    <span className="text-sm font-semibold text-slate-900 dark:text-white mb-3">{day.temp}°</span>
                    
                    {/* Rain Bar */}
                    <div className="w-2 h-16 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden mb-2 relative">
                      <div className="absolute bottom-0 w-full rounded-full transition-all" 
                        style={{ 
                          height: `${Math.min(day.rain, 100)}%`, 
                          background: day.rain > 70 ? '#ef4444' : day.rain > 40 ? '#f59e0b' : '#3b82f6' 
                        }}>
                      </div>
                    </div>
                    <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">{day.rain}%</span>
                  </div>
                ))}
              </div>
              
              {forecast.some(d => d.status === 'storm') && (
                <div className="mt-6 p-4 rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 flex gap-3 text-red-700 dark:text-red-400">
                  <AlertTriangle size={20} className="shrink-0" />
                  <p className="text-sm"><strong className="font-semibold">Predictive Alert:</strong> High severity storm or disruption expected soon. Your coverage is active and will auto-trigger if conditions meet thresholds.</p>
                </div>
              )}
            </div>
            
          </div>

          {/* Side Column */}
          <div className="space-y-6">
            
            {/* Active Coverage */}
            <div className="glass-card p-6 pt-0 overflow-hidden relative">
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-brand-500 to-cyan-400"></div>
              
              <div className="flex justify-between items-center mt-6 mb-6">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">🛡️ Coverage</h3>
                <span className={`px-2.5 py-1 rounded text-xs font-bold ${isCovered ? 'bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400'}`}>
                  {isCovered ? 'ACTIVE' : 'INACTIVE'}
                </span>
              </div>
              
              {isCovered ? (
                <>
                  <div className="space-y-4 text-sm text-slate-700 dark:text-slate-300">
                    <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
                      <span className="text-slate-500">Policy Period</span>
                      <strong className="text-slate-900 dark:text-white">Mar 17 – 23, 2026</strong>
                    </div>
                    <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
                      <span className="text-slate-500">Platform</span>
                      <strong className="text-slate-900 dark:text-white">{user?.platform || 'Zomato'}</strong>
                    </div>
                    <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
                      <span className="text-slate-500">Zone</span>
                      <strong className="text-slate-900 dark:text-white flex items-center gap-1"><MapPin size={14} className="text-brand-500" /> {user ? formatZone(user.zone) : 'Andheri (400053)'}</strong>
                    </div>
                    <div className="flex justify-between items-center pt-2">
                      <span className="text-slate-500">Max Payout</span>
                      <strong className="text-brand-600 dark:text-brand-400 text-lg">₹{premium?.weeklyCoverage?.toLocaleString() || '4,200'}</strong>
                    </div>
                  </div>
                  
                  <div className="mt-8">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Active Triggers</h4>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-surface-950 border border-slate-100 dark:border-slate-800 text-xs font-medium text-slate-600 dark:text-slate-300">
                        <CloudRain size={16} className="text-brand-500 shrink-0" /> Heavy Rain
                      </div>
                      <div className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-surface-950 border border-slate-100 dark:border-slate-800 text-xs font-medium text-slate-600 dark:text-slate-300">
                        <Thermometer size={16} className="text-amber-500 shrink-0" /> Extreme Heat
                      </div>
                      <div className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-surface-950 border border-slate-100 dark:border-slate-800 text-xs font-medium text-slate-600 dark:text-slate-300">
                        <Wind size={16} className="text-slate-400 shrink-0" /> Severe AQI
                      </div>
                      <div className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-surface-950 border border-slate-100 dark:border-slate-800 text-xs font-medium text-slate-600 dark:text-slate-300">
                        <AlertTriangle size={16} className="text-red-500 shrink-0" /> Flood Alert
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <div className="text-center py-6">
                  <div className="w-16 h-16 rounded-full bg-red-50 dark:bg-red-500/10 flex items-center justify-center text-red-500 mx-auto mb-4">
                    <Shield size={32} />
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">You are uninsured!</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 px-4">Your daily earnings are at risk from weather and disruptions.</p>
                  <button onClick={() => window.location.href='/premium'} className="w-full py-3 rounded-xl bg-brand-600 text-white font-semibold hover:bg-brand-700 shadow-md">Get Protected Now</button>
                </div>
              )}
            </div>

            {/* Recent Activity */}
            <div className="glass-card p-6">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">📋 Activity History</h3>
              <div className="space-y-5">
                {dynamicActivity.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="text-xl mt-0.5">{item.icon}</div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-slate-800 dark:text-slate-200 leading-snug">{item.text}</p>
                      <span className="text-xs text-slate-400">{item.time}</span>
                    </div>
                    {item.amount && (
                      <div className={`text-sm font-bold ${item.amount.startsWith('+') ? 'text-green-500' : 'text-slate-500 dark:text-slate-400'}`}>
                        {item.amount}
                      </div>
                    )}
                  </div>
                ))}
                
                {dynamicActivity.length < 3 && (
                  <div className="flex gap-3 opacity-50">
                    <div className="text-xl mt-0.5">⭐</div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-slate-800 dark:text-slate-200 leading-snug">Welcome to GigShield AI</p>
                      <span className="text-xs text-slate-400">Account created</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
        
      </div>
    </div>
  );
}
