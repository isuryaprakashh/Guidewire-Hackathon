import { Link } from 'react-router-dom';
import { Shield, Zap, Brain, TrendingUp, CloudRain, AlertTriangle, ChevronRight, CheckCircle, XCircle, Users, IndianRupee, Clock } from 'lucide-react';

export default function Landing() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-surface-950">
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        {/* Background decorations */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand-500/10 blur-[100px] rounded-full pointer-events-none"></div>
        <div className="absolute top-40 right-20 w-[400px] h-[400px] bg-cyan-500/10 blur-[80px] rounded-full pointer-events-none hidden md:block"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 dark:bg-surface-900 border border-slate-200 dark:border-slate-800 text-sm font-medium text-slate-600 dark:text-slate-300 mb-8 animate-fade-in-up">
            <Zap size={16} className="text-brand-500" />
            <span>AI-Powered Parametric Insurance</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-heading font-extrabold text-slate-900 dark:text-white leading-[1.1] tracking-tight mb-8 animate-fade-in-up delay-100">
            When the storm hits,<br />
            <span className="text-gradient">your paycheck shouldn't.</span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-10 animate-fade-in-up delay-200">
            India's first AI-powered weekly income protection for delivery partners.
            Zero paperwork. Instant payouts. Powered by weather intelligence.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up delay-300">
            <Link to="/register" className="w-full sm:w-auto px-8 py-4 rounded-full bg-brand-600 text-white font-medium hover:bg-brand-700 shadow-md shadow-brand-500/20 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 text-lg">
              Get Covered — ₹49/week
              <ChevronRight size={20} />
            </Link>
            <Link to="/premium" className="w-full sm:w-auto px-8 py-4 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-900 text-slate-700 dark:text-slate-300 font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-all text-lg">
              Calculate My Premium
            </Link>
          </div>
          
          <div className="mt-16 pt-10 border-t border-slate-200 dark:border-slate-800 max-w-3xl mx-auto flex flex-wrap justify-center gap-8 md:gap-16 animate-fade-in-up delay-500">
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-1">₹49</div>
              <div className="text-sm text-slate-500 dark:text-slate-400">Starting weekly</div>
            </div>
            <div className="text-center hidden sm:block">
              <div className="text-2xl md:text-3xl font-light text-slate-300 dark:text-slate-700">|</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-1">&lt;30min</div>
              <div className="text-sm text-slate-500 dark:text-slate-400">Payout time</div>
            </div>
            <div className="text-center hidden sm:block">
              <div className="text-2xl md:text-3xl font-light text-slate-300 dark:text-slate-700">|</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-1">Zero</div>
              <div className="text-sm text-slate-500 dark:text-slate-400">Paperwork</div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 bg-white dark:bg-surface-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-slate-900 dark:text-white mb-6">
              7.7M+ delivery workers have <span className="text-gradient">zero income protection</span>
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              When extreme weather strikes, gig workers bear the full financial loss. No employer safety net. No insurance option. Until now.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="glass-card p-8 group">
              <div className="w-14 h-14 rounded-2xl bg-red-50 dark:bg-red-500/10 flex items-center justify-center text-red-500 mb-6 group-hover:scale-110 transition-transform">
                <CloudRain size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Monsoon Devastation</h3>
              <p className="text-sm font-semibold text-red-500 mb-4">~60 days/year</p>
              <p className="text-slate-600 dark:text-slate-400">Heavy rainfall and flooding halt deliveries entirely. Workers lose ₹800-1,200 per day with no compensation.</p>
            </div>
            <div className="glass-card p-8 group">
              <div className="w-14 h-14 rounded-2xl bg-amber-50 dark:bg-amber-500/10 flex items-center justify-center text-amber-500 mb-6 group-hover:scale-110 transition-transform">
                <AlertTriangle size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Pollution & Heat</h3>
              <p className="text-sm font-semibold text-amber-500 mb-4">~75 days/year</p>
              <p className="text-slate-600 dark:text-slate-400">AQI &gt; 400 or temperatures &gt; 45°C force platform shutdowns. Workers stay home, earnings stay at zero.</p>
            </div>
            <div className="glass-card p-8 group">
              <div className="w-14 h-14 rounded-2xl bg-purple-50 dark:bg-purple-500/10 flex items-center justify-center text-purple-500 mb-6 group-hover:scale-110 transition-transform">
                <Users size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Curfews & Strikes</h3>
              <p className="text-sm font-semibold text-purple-500 mb-4">Unpredictable</p>
              <p className="text-slate-600 dark:text-slate-400">Sudden bandhs and local strikes shut down delivery zones with hours of notice. Total income loss.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-slate-50 dark:bg-surface-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-slate-900 dark:text-white mb-4">
              Protected in <span className="text-gradient">3 simple steps</span>
            </h2>
          </div>
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 relative max-w-5xl mx-auto">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-[100px] left-[15%] right-[15%] h-[2px] bg-gradient-to-r from-brand-200 via-brand-500/50 to-brand-200 dark:from-slate-800 dark:via-brand-500/50 dark:to-slate-800 z-0"></div>

            <div className="relative z-10 flex flex-col items-center text-center max-w-[280px]">
              <div className="text-slate-300 dark:text-slate-700 font-heading text-6xl font-bold mb-4 opacity-50 absolute -top-10 -left-6 -z-10">01</div>
              <div className="w-20 h-20 rounded-full bg-white dark:bg-surface-900 border-4 border-slate-50 dark:border-surface-950 shadow-lg flex items-center justify-center text-brand-500 mb-6">
                <Users size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Sign Up in 2 Minutes</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm">Phone number, delivery platform, working zone, UPI ID. That's it. No documents, no medical checks.</p>
            </div>

            <div className="relative z-10 flex flex-col items-center text-center max-w-[280px]">
              <div className="text-slate-300 dark:text-slate-700 font-heading text-6xl font-bold mb-4 opacity-50 absolute -top-10 -left-6 -z-10">02</div>
              <div className="w-20 h-20 rounded-full bg-white dark:bg-surface-900 border-4 border-slate-50 dark:border-surface-950 shadow-lg flex items-center justify-center text-brand-500 mb-6">
                <IndianRupee size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Pay Weekly Premium</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm">₹49-149/week via UPI. Our AI calculates your personalized rate based on your zone's risk profile.</p>
            </div>

            <div className="relative z-10 flex flex-col items-center text-center max-w-[280px]">
              <div className="text-slate-300 dark:text-slate-700 font-heading text-6xl font-bold mb-4 opacity-50 absolute -top-10 -left-6 -z-10">03</div>
              <div className="w-20 h-20 rounded-full bg-white dark:bg-surface-900 border-4 border-slate-50 dark:border-surface-950 shadow-lg flex items-center justify-center text-brand-500 mb-6">
                <Zap size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Auto-Protected</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm">When our AI detects a disruption in your zone, your payout is auto-credited to UPI. Zero claims to file.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Coverage & Exclusions */}
      <section className="py-20 bg-white dark:bg-surface-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-slate-900 dark:text-white mb-4">
              What your policy <span className="text-gradient">covers</span> and <span className="text-red-500">does not cover</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              Clear coverage rules help workers understand payouts upfront and avoid surprises during claim settlement.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="glass-card p-7 border border-emerald-200 dark:border-emerald-500/20">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  <CheckCircle size={20} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Covered</h3>
              </div>
              <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
                <li className="flex items-start gap-2"><CheckCircle size={16} className="text-emerald-500 mt-0.5 shrink-0" /> Heavy rainfall and flooding disruptions in insured zone</li>
                <li className="flex items-start gap-2"><CheckCircle size={16} className="text-emerald-500 mt-0.5 shrink-0" /> Severe AQI and extreme heat events crossing trigger thresholds</li>
                <li className="flex items-start gap-2"><CheckCircle size={16} className="text-emerald-500 mt-0.5 shrink-0" /> City/zone matched events during insured worker activity window</li>
                <li className="flex items-start gap-2"><CheckCircle size={16} className="text-emerald-500 mt-0.5 shrink-0" /> Auto payout calculation based on trigger days and policy terms</li>
              </ul>
            </div>

            <div className="glass-card p-7 border border-red-200 dark:border-red-500/20">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400 flex items-center justify-center">
                  <XCircle size={20} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Not Covered (Policy Exclusions)</h3>
              </div>
              <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
                <li className="flex items-start gap-2"><XCircle size={16} className="text-red-500 mt-0.5 shrink-0" /> War or armed conflict-related losses</li>
                <li className="flex items-start gap-2"><XCircle size={16} className="text-red-500 mt-0.5 shrink-0" /> Terrorism-related events</li>
                <li className="flex items-start gap-2"><XCircle size={16} className="text-red-500 mt-0.5 shrink-0" /> Pandemic / epidemic public health emergencies</li>
                <li className="flex items-start gap-2"><XCircle size={16} className="text-red-500 mt-0.5 shrink-0" /> Nuclear and radiation-related incidents</li>
              </ul>
              <p className="mt-5 text-xs text-slate-500 dark:text-slate-400">
                Excluded-risk claims are auto-rejected by policy checks before fraud scoring and payout.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-white dark:bg-surface-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center bg-gradient-to-br from-brand-600 to-cyan-500 rounded-3xl p-12 md:p-20 shadow-xl shadow-brand-500/20 text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">Ready to protect your income?</h2>
            <p className="text-brand-50 text-xl mb-10 max-w-2xl mx-auto">Join thousands of delivery partners who never worry about weather again.</p>
            <Link to="/register" className="inline-flex items-center gap-2 px-10 py-5 rounded-full bg-white text-brand-600 font-bold hover:bg-slate-50 shadow-lg hover:-translate-y-1 transition-all text-lg">
              Start Your Coverage
              <ChevronRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-surface-950 py-12 text-center">
        <div className="flex items-center justify-center gap-2 mb-4 text-slate-800 dark:text-white">
          <Shield size={24} className="text-brand-500" />
          <span className="font-heading font-bold text-xl">GigShieldAI</span>
        </div>
        <p className="text-slate-500 dark:text-slate-400 text-sm">© 2026 GigShield AI — Built for Guidewire DEVTrails 2026</p>
      </footer>
    </div>
  );
}
