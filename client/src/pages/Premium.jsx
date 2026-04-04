import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calculator, MapPin, Shield, TrendingDown, Info, ChevronRight, Star, FileText } from 'lucide-react';
import { API_URL } from '../config';
import PolicyTerms from '../components/PolicyTerms';

const zoneData = {
  '400053': { name: 'Andheri East, Mumbai (400053)', risk: 1.6, label: 'HIGH', color: 'danger', factors: ['Flood-prone (Mithi river)', 'Heavy monsoon rainfall', 'Waterlogging hotspot'] },
  '400050': { name: 'Bandra West, Mumbai (400050)', risk: 1.5, label: 'HIGH', color: 'danger', factors: ['Coastal flooding risk', 'Heavy rainfall zone', 'Traffic disruption prone'] },
  '110001': { name: 'Connaught Place, Delhi (110001)', risk: 1.4, label: 'HIGH', color: 'danger', factors: ['Severe winter AQI', 'Extreme summer heat', 'Political disruption zone'] },
  '122001': { name: 'Gurugram, NCR (122001)', risk: 1.5, label: 'HIGH', color: 'danger', factors: ['AQI frequently >400', 'Extreme heat 45°C+', 'Waterlogging in monsoon'] },
  '560034': { name: 'Koramangala, BLR (560034)', risk: 1.0, label: 'MEDIUM', color: 'warning', factors: ['Occasional flooding', 'Moderate rain risk', 'Generally stable'] },
  '560102': { name: 'HSR Layout, BLR (560102)', risk: 0.6, label: 'LOW', color: 'success', factors: ['Well-drained area', 'Moderate climate', 'Low disruption history'] },
  '600017': { name: 'T. Nagar, Chennai (600017)', risk: 1.3, label: 'MEDIUM', color: 'warning', factors: ['Cyclone season risk', 'Northeast monsoon', 'Flood-prone pockets'] },
  '411057': { name: 'Hinjewadi, Pune (411057)', risk: 0.7, label: 'LOW', color: 'success', factors: ['Low flood risk', 'Moderate rainfall', 'Stable weather'] },
};

export default function Premium() {
  const navigate = useNavigate();
  const savedUser = JSON.parse(localStorage.getItem('gigshield_user') || '{}');
  
  const [zone, setZone] = useState(savedUser.zone || '400053');
  const [platform, setPlatform] = useState(savedUser.platform || 'Zomato');
  const [dailyEarning, setDailyEarning] = useState(savedUser.avgDailyEarning || 1000);
  const [trustScore, setTrustScore] = useState(savedUser.trustScore || 50);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const token = localStorage.getItem('gigshield_token');
  
  const baseRate = 99;
  const zoneInfo = zoneData[zone];
  const zoneMultiplier = zoneInfo?.risk || 1.0;
  const personaFactor = platform === 'Zomato' || platform === 'Swiggy' ? 1.0 : platform === 'Zepto' || platform === 'Blinkit' ? 1.1 : 0.9;
  const trustDiscount = Math.min(trustScore / 100, 0.3);
  const weeklyPremium = Math.round(baseRate * zoneMultiplier * personaFactor * (1 - trustDiscount));
  const weeklyCoverage = dailyEarning * 5;

  const verifyPayment = async (paymentResponse) => {
    try {
      const res = await fetch(`${API_URL}/payment/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(paymentResponse)
      });
      const data = await res.json();
      if (data.success) {
        // Update local user data
        const savedUser = JSON.parse(localStorage.getItem('gigshield_user') || '{}');
        savedUser.totalEarningsProtected = (savedUser.totalEarningsProtected || 0) + weeklyCoverage;
        savedUser.currentPremium = weeklyPremium;
        savedUser.zone = zone;
        localStorage.setItem('gigshield_user', JSON.stringify(savedUser));
        localStorage.setItem('gigshield_premium', JSON.stringify({ weeklyPremium, weeklyCoverage }));
        navigate('/dashboard');
      } else {
        setError(data.message || 'Payment verification failed');
      }
    } catch (err) {
      setError('Payment verification failed');
    }
    setLoading(false);
  };

  const handleUpgradePayment = async () => {
    if (!agreedToTerms) {
      setError('Please review and agree to the policy terms.');
      return;
    }
    if (!token) {
      navigate('/login');
      return;
    }
    setLoading(true);
    setError('');
    
    try {
      const orderRes = await fetch(`${API_URL}/payment/create-subscription`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ amount: weeklyPremium })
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
        name: 'GigShield AI — Premium',
        description: 'Instant Upgraded Coverage',
        order_id: orderData.order.id,
        handler: async function (response) {
          await verifyPayment(response);
        },
        prefill: { email: 'worker@gigshield.ai' },
        theme: { color: '#6366f1' }
      };
      
      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', function (response){
        setError('Payment failed: ' + response.error.description);
        setLoading(false);
      });
      rzp.open();
    } catch (err) {
      setError('Payment initiation failed');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-20 bg-slate-50 dark:bg-surface-950 px-4 animate-fade-in">
      <div className="max-w-6xl mx-auto">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-50 dark:bg-brand-500/10 text-brand-600 dark:text-brand-400 text-sm font-semibold mb-4 border border-brand-100 dark:border-brand-500/20">
            <Calculator size={16} />
            Premium Calculator
          </div>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-slate-900 dark:text-white mb-4">
            See your <span className="text-gradient">personalized rate</span>
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Our AI calculates your weekly premium based on your zone risk, platform, and trust score. Fair and transparent.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Calculator Controls (Left) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="glass-card p-6 md:p-8">
              <h3 className="flex items-center gap-2 text-xl font-bold text-slate-900 dark:text-white mb-6">
                <Calculator className="text-brand-500" size={24} /> 
                Configure Your Plan
              </h3>

              <div className="space-y-8">
                {/* Zone Select */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Primary Working Zone</label>
                  <select 
                    className="w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-surface-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-all appearance-none cursor-pointer" 
                    value={zone} 
                    onChange={(e) => setZone(e.target.value)}
                  >
                    <option value="">Select your zone...</option>
                    {Object.entries(zoneData).map(([key, val]) => (
                      <option key={key} value={key}>{val.name}</option>
                    ))}
                  </select>
                </div>

                {/* Platform */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Delivery Platform</label>
                  <div className="flex flex-wrap gap-2">
                    {['Zomato', 'Swiggy', 'Zepto', 'Blinkit', 'Amazon', 'Flipkart'].map(p => (
                      <button key={p} 
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${platform === p ? 'bg-brand-600 text-white shadow-md shadow-brand-500/20' : 'bg-slate-100 dark:bg-surface-900 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'}`}
                        onClick={() => setPlatform(p)}>
                        {p}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Earnings Slider */}
                <div>
                  <div className="flex justify-between items-end mb-2">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Average Daily Earning</label>
                    <span className="text-lg font-bold text-slate-900 dark:text-white">₹{dailyEarning}</span>
                  </div>
                  <input type="range" min="400" max="2000" step="100" value={dailyEarning}
                    onChange={(e) => setDailyEarning(Number(e.target.value))} 
                    className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-brand-500" />
                  <div className="flex justify-between text-xs text-slate-400 mt-2 font-medium">
                    <span>₹400</span><span>₹2,000</span>
                  </div>
                </div>

                {/* Trust Score Slider */}
                <div>
                  <div className="flex justify-between items-end mb-2">
                    <label className="flex items-center gap-1.5 text-sm font-semibold text-slate-700 dark:text-slate-300">
                      Trust Score <Star size={14} className="text-amber-500 fill-amber-500" />
                    </label>
                    <span className="text-lg font-bold text-slate-900 dark:text-white">{trustScore}/100</span>
                  </div>
                  <input type="range" min="0" max="100" value={trustScore}
                    onChange={(e) => setTrustScore(Number(e.target.value))} 
                    className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500" />
                  <div className="flex justify-between text-xs text-slate-400 mt-2 font-medium">
                    <span>New User (0)</span><span>Veteran (100)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Formula Explanation */}
            <div className="glass-card p-6 bg-slate-50 dark:bg-surface-900 border-dashed border-2">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                <Shield className="text-brand-500" size={20} /> 
                Actuarial Core
              </h3>
              <div className="bg-white dark:bg-surface-950 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 font-mono text-sm text-brand-600 dark:text-brand-400 mb-4 overflow-x-auto whitespace-nowrap">
                Premium = Base × ZoneRisk × PlatformFactor × (1 - TrustDiscount)
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Our AI model analyzes <strong className="text-slate-900 dark:text-white">historical weather data</strong>, <strong className="text-slate-900 dark:text-white">zone-level disruption frequency</strong>, and your <strong className="text-slate-900 dark:text-white">personal claim history</strong> to calculate the fairest possible premium.
              </p>
            </div>
          </div>

          {/* Result Panel (Right) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-card overflow-hidden">
              {/* Top Banner */}
              <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3 blur-xl"></div>
                <div className="relative z-10">
                  <span className="text-slate-300 text-sm font-medium uppercase tracking-wider block mb-2">Your Weekly Premium</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-light text-slate-400">₹</span>
                    <span className="text-6xl font-heading font-bold">{zone ? weeklyPremium : '—'}</span>
                    <span className="text-slate-400 font-medium">/week</span>
                  </div>
                </div>
              </div>

              {/* Invoice Breakdown */}
              <div className="p-6 md:p-8 bg-white dark:bg-surface-900">
                {zone ? (
                  <div className="space-y-4 text-sm animate-fade-in text-slate-700 dark:text-slate-300">
                    <div className="flex justify-between items-center">
                      <span>Base Rate</span>
                      <span className="font-semibold text-slate-900 dark:text-white">₹{baseRate}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Zone Risk ({zoneInfo?.label})</span>
                      <span className={`px-2 py-0.5 rounded text-xs font-bold ${zoneInfo?.color === 'danger' ? 'bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400' : zoneInfo?.color === 'warning' ? 'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400' : 'bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400'}`}>
                        ×{zoneMultiplier}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Platform Factor ({platform})</span>
                      <span className="font-semibold text-slate-900 dark:text-white">×{personaFactor}</span>
                    </div>
                    <div className="flex justify-between items-center text-green-600 dark:text-green-400 font-medium py-1">
                      <span className="flex items-center gap-1.5"><TrendingDown size={14} /> Trust Discount</span>
                      <span>-{Math.round(trustDiscount * 100)}%</span>
                    </div>
                    
                    <div className="h-px w-full bg-slate-200 dark:bg-slate-800 my-4"></div>
                    
                    <div className="flex justify-between items-center text-lg">
                      <span className="font-bold text-slate-900 dark:text-white">Weekly Coverage</span>
                      <strong className="text-brand-600 dark:text-brand-400">₹{weeklyCoverage.toLocaleString()}</strong>
                    </div>
                    <div className="flex justify-between items-center text-xs text-slate-500 dark:text-slate-400 mt-1">
                      <span>Estimated Monthly Cost</span>
                      <span>₹{(weeklyPremium * 4).toLocaleString()}/mo</span>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                      <label className="flex items-start gap-3 cursor-pointer group">
                        <input 
                          type="checkbox" 
                          className="mt-1 w-4 h-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500 cursor-pointer"
                          checked={agreedToTerms}
                          onChange={(e) => setAgreedToTerms(e.target.checked)}
                        />
                        <span className="text-xs text-slate-500 dark:text-slate-400 leading-normal group-hover:text-slate-700 dark:group-hover:text-slate-300 transition-colors">
                          I have read and agree to the <button type="button" onClick={() => setIsTermsOpen(true)} className="text-brand-600 dark:text-brand-400 font-bold hover:underline">Standard Policy Terms</button> including standard exclusions.
                        </span>
                      </label>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8 text-slate-400 dark:text-slate-500 space-y-3">
                    <MapPin size={40} className="mx-auto opacity-20" />
                    <p>Select a zone to calculate premium</p>
                  </div>
                )}

                <button 
                  className="w-full mt-6 py-4 rounded-xl bg-brand-600 text-white font-bold hover:bg-brand-700 shadow-md shadow-brand-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                  disabled={!zone || loading || !agreedToTerms}
                  onClick={token ? handleUpgradePayment : () => navigate('/register')}
                >
                  {loading ? 'Processing...' : (token ? 'Pay & Upgrade Coverage' : 'Sign Up to Get Covered')} 
                  <ChevronRight size={18} />
                </button>
                {error && <p className="text-red-500 text-center text-sm mt-3 font-medium">{error}</p>}
              </div>
            </div>

            {/* Zone Info Context */}
            {zone && zoneInfo && (
              <div className="glass-card p-6 animate-fade-in bg-slate-50 dark:bg-surface-900 border-l-4 border-l-brand-500">
                <h4 className="flex items-center gap-2 font-bold text-slate-900 dark:text-white mb-3 text-sm uppercase tracking-wide">
                  <MapPin size={16} className="text-brand-500" /> {zoneInfo.name} Risks
                </h4>
                <ul className="space-y-2">
                  {zoneInfo.factors.map((f, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                      <Info size={16} className="mt-0.5 text-slate-400 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

        </div>
      </div>

      <PolicyTerms isOpen={isTermsOpen} onClose={() => setIsTermsOpen(false)} />
    </div>
  );
}
