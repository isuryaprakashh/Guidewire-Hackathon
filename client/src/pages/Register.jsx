import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Shield, MapPin, Smartphone, User, ArrowRight, Mail, Lock, Check } from 'lucide-react';

const API_URL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' ? 'http://localhost:5000/api' : 'https://guidewire-hackathon.onrender.com/api';

export default function Register() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '', email: '', password: '', phone: '', platform: '', zone: '', pincode: '', upiId: '', avgDailyEarning: ''
  });
  const [result, setResult] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const zones = [
    { value: '400053', label: 'Mumbai — Andheri East (400053) [HIGH FLOOD RISK]', risk: 'high' },
    { value: '400050', label: 'Mumbai — Bandra West (400050) [HIGH FLOOD RISK]', risk: 'high' },
    { value: '110001', label: 'Delhi — Connaught Place (110001) [HIGH AQI RISK]', risk: 'high' },
    { value: '122001', label: 'Gurugram (122001) [HIGH AQI + HEAT RISK]', risk: 'high' },
    { value: '560034', label: 'Bangalore — Koramangala (560034) [MEDIUM RISK]', risk: 'medium' },
    { value: '560102', label: 'Bangalore — HSR Layout (560102) [LOW RISK]', risk: 'low' },
    { value: '600017', label: 'Chennai — T. Nagar (600017) [CYCLONE RISK]', risk: 'medium' },
    { value: '411057', label: 'Pune — Hinjewadi (411057) [LOW RISK]', risk: 'low' },
  ];

  const handleRegister = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!data.success) {
        setError(data.message || 'Registration failed');
        setLoading(false);
        return;
      }
      // Save to localStorage
      localStorage.setItem('gigshield_token', data.token);
      localStorage.setItem('gigshield_user', JSON.stringify(data.user));
      localStorage.setItem('gigshield_premium', JSON.stringify(data.premium));
      setResult(data);
      setStep(4);
    } catch (err) {
      setError('Server error. Please try again.');
    }
    setLoading(false);
  };

  const verifyPayment = async (paymentResponse) => {
    try {
      const token = localStorage.getItem('gigshield_token');
      const verifyRes = await fetch(`${API_URL}/payment/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(paymentResponse)
      });
      const verifyData = await verifyRes.json();
      if (verifyData.success) {
         navigate('/dashboard');
      } else {
         setError('Payment verification failed');
      }
    } catch (err) {
      setError('Payment verification error');
    }
  };

  const handlePayment = async () => {
    if (!result?.premium?.weeklyPremium) return navigate('/dashboard');
    
    setLoading(true);
    setError('');
    try {
      const token = localStorage.getItem('gigshield_token');
      const orderRes = await fetch(`${API_URL}/payment/create-subscription`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ amount: result.premium.weeklyPremium })
      });
      const orderData = await orderRes.json();
      
      if (!orderData.success) {
        setError('Failed to create payment subscription');
        setLoading(false);
        return;
      }

      if (orderData.mock) {
        await verifyPayment({ ...orderData.order, mock: true, razorpay_order_id: orderData.order.id });
        return;
      }

      const options = {
        key: orderData.key_id || import.meta.env.VITE_RAZORPAY_KEY_ID || 'rzp_test_placeholder',
        amount: orderData.order.amount,
        currency: orderData.order.currency,
        name: 'GigShield AI',
        description: 'Weekly Auto-Renewing Premium',
        order_id: orderData.order.id, // Using order_id as fallback for Subscriptions
        handler: async function (response) {
          await verifyPayment(response);
        },
        prefill: { name: form.name, email: form.email, contact: form.phone },
        theme: { color: '#6366f1' }
      };
      
      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', function (response){
        setError('Payment failed: ' + response.error.description);
      });
      rzp.open();
    } catch (err) {
      setError('Payment initiation failed');
    }
    setLoading(false);
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="animate-fade-in">
            <div className="mb-8">
              <div className="w-12 h-12 rounded-xl bg-brand-50 dark:bg-brand-500/10 flex items-center justify-center text-brand-600 dark:text-brand-400 mb-4">
                <User size={24} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Personal Details</h3>
              <p className="text-slate-500 dark:text-slate-400">Tell us about yourself</p>
            </div>
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
                <input className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-surface-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-all placeholder:text-slate-400" name="name" value={form.name} onChange={handleChange} placeholder="Ravi Kumar" />
              </div>
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300 mb-1"><Mail size={14} /> Email Address</label>
                <input className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-surface-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-all placeholder:text-slate-400" name="email" type="email" value={form.email} onChange={handleChange} placeholder="ravi@example.com" />
              </div>
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300 mb-1"><Lock size={14} /> Password</label>
                <input className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-surface-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-all placeholder:text-slate-400" name="password" type="password" value={form.password} onChange={handleChange} placeholder="Create a password" />
              </div>
            </div>
            <button className="mt-8 w-full py-3.5 rounded-xl bg-brand-600 text-white font-medium hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2" onClick={() => setStep(2)} disabled={!form.name || !form.email || !form.password}>
              Continue <ArrowRight size={18} />
            </button>
          </div>
        );
      case 2:
        return (
          <div className="animate-fade-in">
            <div className="mb-8">
              <div className="w-12 h-12 rounded-xl bg-brand-50 dark:bg-brand-500/10 flex items-center justify-center text-brand-600 dark:text-brand-400 mb-4">
                <Smartphone size={24} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Delivery Platform</h3>
              <p className="text-slate-500 dark:text-slate-400">Which platform do you deliver for?</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
              {['Zomato', 'Swiggy', 'Zepto', 'Blinkit', 'Amazon', 'Flipkart'].map(p => (
                <button key={p} className={`py-3 px-2 rounded-xl border text-sm font-medium transition-all ${form.platform === p ? 'border-brand-500 bg-brand-50 dark:bg-brand-500/10 text-brand-700 dark:text-brand-400' : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700'}`}
                  onClick={() => setForm({ ...form, platform: p })}>
                  {p}
                </button>
              ))}
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Average Daily Earning (₹)</label>
              <input className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-surface-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-all placeholder:text-slate-400" name="avgDailyEarning" value={form.avgDailyEarning} onChange={handleChange} placeholder="e.g., 1000" type="number" />
            </div>
            <div className="flex gap-4 mt-8">
              <button className="py-3.5 px-6 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 font-medium hover:bg-slate-50 dark:hover:bg-surface-900 transition-all" onClick={() => setStep(1)}>Back</button>
              <button className="flex-1 py-3.5 rounded-xl bg-brand-600 text-white font-medium hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2" onClick={() => setStep(3)} disabled={!form.platform}>
                Continue <ArrowRight size={18} />
              </button>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="animate-fade-in">
            <div className="mb-8">
              <div className="w-12 h-12 rounded-xl bg-brand-50 dark:bg-brand-500/10 flex items-center justify-center text-brand-600 dark:text-brand-400 mb-4">
                <MapPin size={24} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Working Zone & Payment</h3>
              <p className="text-slate-500 dark:text-slate-400">Select your primary delivery zone</p>
            </div>
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Primary Working Zone</label>
                <select className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-surface-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-all appearance-none cursor-pointer" name="zone" value={form.zone} onChange={handleChange}>
                  <option value="">Select your zone...</option>
                  {zones.map(z => (
                    <option key={z.value} value={z.value}>{z.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Working Pincode</label>
                <input className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-surface-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-all placeholder:text-slate-400" name="pincode" value={form.pincode} onChange={handleChange} placeholder="400053" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">UPI ID (for payouts)</label>
                <input className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-surface-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-all placeholder:text-slate-400" name="upiId" value={form.upiId} onChange={handleChange} placeholder="ravi@paytm" />
              </div>
            </div>
            {error && <p className="text-red-500 text-sm mt-3">{error}</p>}
            <div className="flex gap-4 mt-8">
              <button className="py-3.5 px-6 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 font-medium hover:bg-slate-50 dark:hover:bg-surface-900 transition-all" onClick={() => setStep(2)}>Back</button>
              <button className="flex-1 py-3.5 rounded-xl bg-brand-600 text-white font-medium hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2" onClick={handleRegister} disabled={!form.zone || loading}>
                {loading ? 'Creating Account...' : 'Complete Setup'} <ArrowRight size={18} />
              </button>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="animate-fade-in text-center flex flex-col items-center">
            <div className="w-20 h-20 rounded-full bg-green-50 dark:bg-green-500/10 flex items-center justify-center text-green-500 mb-6 mx-auto">
              <Check size={40} />
            </div>
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Welcome to GigShield AI! 🎉</h3>
            <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-md">Your account has been created. Here's your AI-calculated risk profile:</p>
            
            <div className="w-full glass-card p-6 text-left space-y-4 mb-8">
              <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
                <span className="text-slate-500 dark:text-slate-400">Name:</span>
                <strong className="text-slate-900 dark:text-white">{result?.user?.name}</strong>
              </div>
              <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
                <span className="text-slate-500 dark:text-slate-400">Zone:</span>
                <strong className="text-slate-900 dark:text-white">{zones.find(z => z.value === result?.user?.zone)?.label || result?.user?.zone}</strong>
              </div>
              <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
                <span className="text-slate-500 dark:text-slate-400">Risk Level:</span>
                <span className={`px-3 py-1 text-xs font-bold rounded-full ${result?.user?.riskProfile?.riskLabel === 'HIGH' ? 'bg-red-50 text-red-600 border border-red-200 dark:bg-red-500/10 dark:border-red-500/30' : result?.user?.riskProfile?.riskLabel === 'MEDIUM' ? 'bg-amber-50 text-amber-600 border border-amber-200 dark:bg-amber-500/10 dark:border-amber-500/30' : 'bg-green-50 text-green-600 border border-green-200 dark:bg-green-500/10 dark:border-green-500/30'}`}>
                  {result?.user?.riskProfile?.riskLabel}
                </span>
              </div>
              <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
                <span className="text-slate-500 dark:text-slate-400">Weekly Premium:</span>
                <strong className="text-brand-600 dark:text-brand-400 text-lg">₹{result?.premium?.weeklyPremium}/wk</strong>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500 dark:text-slate-400">Weekly Coverage:</span>
                <strong className="text-slate-900 dark:text-white">₹{result?.premium?.weeklyCoverage?.toLocaleString()}</strong>
              </div>
            </div>
            
            {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
            <button 
              onClick={handlePayment} 
              disabled={loading}
              className="w-full py-4 rounded-xl bg-brand-600 text-white font-bold hover:bg-brand-700 shadow-md shadow-brand-500/20 transition-all flex items-center justify-center gap-2 mb-3"
            >
              {loading ? 'Processing...' : `Pay ₹${result?.premium?.weeklyPremium} to Activate Policy Now`} <ArrowRight size={18} />
            </button>
            <button 
              onClick={() => navigate('/dashboard')} 
              className="w-full py-3 text-slate-500 dark:text-slate-400 text-sm font-medium hover:text-slate-800 dark:hover:text-white transition-colors"
            >
              Explore Dashboard (Activate Later)
            </button>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-surface-950 pt-24 pb-12 px-4 flex justify-center items-center">
      <div className="w-full max-w-5xl bg-white dark:bg-surface-900 rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row border border-slate-200 dark:border-slate-800">
        
        {/* Sidebar */}
        <div className="md:w-[35%] bg-slate-50 dark:bg-surface-950 p-8 md:p-10 border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-800 flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-500 to-cyan-400 flex items-center justify-center text-white mb-6 shadow-md shadow-brand-500/20">
              <Shield size={24} />
            </div>
            <h2 className="text-3xl font-heading font-bold text-slate-900 dark:text-white mb-3">
              Get covered in <br/><span className="text-gradient">2 minutes</span>
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-10">
              No documents. No medical checks. Just your email and delivery details.
            </p>
            
            <div className="space-y-6">
              {[1, 2, 3].map((s, idx) => (
                <div key={s} className="flex items-start gap-4 rel">
                  {/* Connector Line */}
                  {idx !== 2 && (
                    <div className={`absolute left-3.5 top-8 w-0.5 h-10 ${step > s ? 'bg-brand-500' : 'bg-slate-200 dark:bg-slate-800'}`}></div>
                  )}
                  <div className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-colors ${step > s ? 'bg-brand-500 border-brand-500 text-white' : step === s ? 'border-brand-500 text-brand-500 bg-white dark:bg-surface-900' : 'border-slate-200 dark:border-slate-700 text-slate-400 bg-slate-100 dark:bg-surface-950'}`}>
                    {step > s ? <Check size={14} /> : s}
                  </div>
                  <div className="mt-1">
                    <span className={`text-sm font-medium ${step >= s ? 'text-slate-900 dark:text-white' : 'text-slate-400'}`}>
                      {s === 1 ? 'Account Info' : s === 2 ? 'Platform Data' : 'Zone & Payment'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800">
            <p className="text-xs text-slate-400 text-center md:text-left">
              Secure 256-bit encrypted data processing.
            </p>
          </div>
        </div>

        {/* Form Area */}
        <div className="md:w-[65%] p-8 md:p-12 flex flex-col justify-center">
          {renderStep()}
        </div>
        
      </div>
    </div>
  );
}
