import { Shield, Users, IndianRupee, AlertTriangle, TrendingUp, Activity, MapPin, Eye } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

const claimsByZone = [
  { zone: 'Andheri', claims: 156, approved: 142, denied: 14 },
  { zone: 'Bandra', claims: 98, approved: 89, denied: 9 },
  { zone: 'Gurugram', claims: 134, approved: 118, denied: 16 },
  { zone: 'C.Place', claims: 87, approved: 79, denied: 8 },
  { zone: 'Koramgla', claims: 45, approved: 43, denied: 2 },
  { zone: 'T.Nagar', claims: 67, approved: 61, denied: 6 },
];

const fraudData = [
  { name: 'Genuine Claims', value: 532, color: '#10b981' },
  { name: 'Flagged & Reviewed', value: 43, color: '#f59e0b' },
  { name: 'Confirmed Fraud', value: 18, color: '#ef4444' },
  { name: 'Appeals Overturned', value: 7, color: '#818cf8' },
];

const weeklyTrend = [
  { week: 'W1', premiums: 45000, payouts: 12000, loss_ratio: 26.7 },
  { week: 'W2', premiums: 52000, payouts: 8000, loss_ratio: 15.4 },
  { week: 'W3', premiums: 58000, payouts: 34000, loss_ratio: 58.6 },
  { week: 'W4', premiums: 61000, payouts: 15000, loss_ratio: 24.6 },
  { week: 'W5', premiums: 64000, payouts: 42000, loss_ratio: 65.6 },
  { week: 'W6', premiums: 67000, payouts: 18000, loss_ratio: 26.9 },
  { week: 'W7', premiums: 70000, payouts: 9000, loss_ratio: 12.9 },
  { week: 'W8', premiums: 72000, payouts: 21000, loss_ratio: 29.2 },
];

const recentFraudAlerts = [
  { id: 1, type: 'Syndicate Ring', zone: 'Andheri', workers: 12, confidence: 'HIGH', time: '14 min ago', status: 'investigating' },
  { id: 2, type: 'GPS Spoofing', zone: 'Gurugram', workers: 1, confidence: 'MEDIUM', time: '2 hrs ago', status: 'confirmed' },
  { id: 3, type: 'Temporal Cluster', zone: 'Bandra', workers: 8, confidence: 'LOW', time: '5 hrs ago', status: 'dismissed' },
];

const predictiveAlerts = [
  { zone: 'Mumbai — West', event: 'Heavy Rainfall', probability: 89, impact: '~₹32,000 in claims', date: 'Tomorrow' },
  { zone: 'Delhi NCR', event: 'AQI > 400', probability: 72, impact: '~₹18,000 in claims', date: 'Thu-Fri' },
  { zone: 'Chennai', event: 'Cyclone Watch', probability: 34, impact: '~₹45,000 in claims', date: 'Next week' },
];

const sensitivityAnalysis = [
  { factor: 'Rainfall Intensity (+15%)', impact: '+₹12,400 Payouts', resilience: 'STABLE', color: 'emerald' },
  { factor: 'AQI Over 400 (+20%)', impact: '+₹8,200 Payouts', resilience: 'STABLE', color: 'emerald' },
  { factor: 'Worker Density (+10%)', impact: '+₹5,800 Premiums', resilience: 'IMPROVED', color: 'blue' },
  { factor: 'Fraud Incidence (+5%)', impact: '-₹4,100 Profit', resilience: 'WARNING', color: 'amber' },
];

const modelMetrics = [
  { name: 'XGBoost Premium Engine', metric: 'RMSE', value: '4.2 INR', status: 'Optimal', detail: 'Trained on IMD 1901-2023' },
  { name: 'MLBV Fraud Detection', metric: 'F1-Score', value: '0.91', status: 'Optimal', detail: 'Precision: 0.94, Recall: 0.89' },
  { name: 'LSTM Disruption Radar', metric: 'Accuracy', value: '87%', status: 'Refining', detail: 'Predicts 7-day windows' },
];

export default function AdminDashboard() {
  return (
    <div className="min-h-screen pt-24 pb-12 bg-slate-50 dark:bg-surface-950 px-4 animate-fade-in">
      <div className="max-w-7xl mx-auto">
        
        {/* Header  */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Insurer Dashboard</h1>
            <p className="text-slate-500 dark:text-slate-400">GigShield AI — Global Analytics & Risk Management</p>
          </div>
          <span className="px-3 py-1.5 bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400 rounded-lg text-xs font-bold tracking-widest border border-blue-200 dark:border-blue-500/30">
            ADMIN VIEW
          </span>
        </div>

        {/* KPI Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6 mb-6">
          <div className="bg-white dark:bg-surface-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 flex items-center justify-center text-indigo-500 mb-4">
              <Users size={18} />
            </div>
            <div className="text-xl font-bold text-slate-900 dark:text-white mb-1">2,847</div>
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Active Policies</div>
          </div>
          
          <div className="bg-white dark:bg-surface-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center text-emerald-500 mb-4">
              <IndianRupee size={18} />
            </div>
            <div className="text-xl font-bold text-slate-900 dark:text-white mb-1">₹4,89,000</div>
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Total Premiums</div>
          </div>
          
          <div className="bg-white dark:bg-surface-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-500/10 flex items-center justify-center text-amber-500 mb-4">
              <TrendingUp size={18} />
            </div>
            <div className="text-xl font-bold text-slate-900 dark:text-white mb-1">32.4%</div>
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Avg Loss Ratio</div>
          </div>

          <div className="bg-white dark:bg-surface-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center text-blue-500 mb-4">
              <Shield size={18} />
            </div>
            <div className="text-xl font-bold text-slate-900 dark:text-white mb-1">218%</div>
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Solvency Margin</div>
          </div>
          
          <div className="bg-white dark:bg-surface-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow shadow-[inset_0_0_20px_rgba(239,68,68,0.03)] border-b-2 border-b-red-500">
            <div className="w-10 h-10 rounded-xl bg-red-50 dark:bg-red-500/10 flex items-center justify-center text-red-500 mb-4">
              <AlertTriangle size={18} />
            </div>
            <div className="text-xl font-bold text-slate-900 dark:text-white mb-1">18</div>
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Fraud Caught</div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {/* Premium vs Payout Trend */}
          <div className="bg-white dark:bg-surface-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-6">📈 Premiums vs Payouts — Weekly</h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-grid, rgba(148, 163, 184, 0.1))" />
                  <XAxis dataKey="week" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `₹${(v/1000)}k`} />
                  <Tooltip
                    contentStyle={{ background: '#0f172a', border: 'none', borderRadius: '12px', color: '#f1f5f9', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.2)' }}
                    itemStyle={{ color: '#f8fafc' }}
                    formatter={(value) => [`₹${value.toLocaleString()}`, '']}
                  />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: '12px' }} />
                  <Bar dataKey="premiums" fill="#6366f1" radius={[4, 4, 0, 0]} name="Premiums Collected" />
                  <Bar dataKey="payouts" fill="#10b981" radius={[4, 4, 0, 0]} name="Payouts Made" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Claims by Zone */}
          <div className="bg-white dark:bg-surface-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-6">📍 Claims by Zone</h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={claimsByZone} layout="vertical" margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="var(--color-grid, rgba(148, 163, 184, 0.1))" />
                  <XAxis type="number" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis dataKey="zone" type="category" stroke="#94a3b8" fontSize={12} width={70} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{ background: '#0f172a', border: 'none', borderRadius: '12px', color: '#f1f5f9', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.2)' }}
                    itemStyle={{ color: '#f8fafc' }}
                  />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: '12px' }} />
                  <Bar dataKey="approved" stackId="a" fill="#10b981" name="Approved" radius={[0, 4, 4, 0]} />
                  <Bar dataKey="denied" stackId="a" fill="#ef4444" name="Denied" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Fraud Detection Pie */}
          <div className="lg:col-span-1 bg-white dark:bg-surface-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-2">🛡️ MLBV Fraud Defense</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">Multi-Layer Behavioral Verification Breakdown</p>
            
            <div className="flex flex-col items-center">
              <div className="h-[220px] w-full max-w-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={fraudData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={4} dataKey="value" stroke="none">
                      {fraudData.map((entry, index) => (
                        <Cell key={index} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ background: '#0f172a', border: 'none', borderRadius: '12px', color: '#f1f5f9' }}
                      itemStyle={{ color: '#f8fafc' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="w-full space-y-3 mt-4">
                {fraudData.map((item, i) => (
                  <div key={i} className="flex justify-between items-center text-sm">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full" style={{ background: item.color }}></span>
                      <span className="text-slate-600 dark:text-slate-300">{item.name}</span>
                    </div>
                    <strong className="text-slate-900 dark:text-white">{item.value}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Predictive Analytics & Sensitivity */}
          <div className="lg:col-span-2 space-y-6">
            {/* Predictive Alerts */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 shadow-sm overflow-hidden relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3 blur-2xl"></div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-6 relative z-10">🔮 Portfolio Impact Forecast</h3>
              <div className="space-y-4 relative z-10">
                {predictiveAlerts.map((alert, i) => (
                  <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col sm:flex-row justify-between sm:items-center gap-4 hover:bg-white/10 transition-colors">
                    <div>
                      <h4 className="font-bold text-white text-base">{alert.event}</h4>
                      <p className="text-slate-400 text-sm flex items-center gap-1.5 mt-1"><MapPin size={14} /> {alert.zone} • {alert.date}</p>
                    </div>
                    <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-1 min-w-[140px]">
                      <div className="flex justify-between w-full text-xs font-medium mb-1">
                        <span className={alert.probability > 70 ? 'text-red-400' : alert.probability > 50 ? 'text-amber-400' : 'text-emerald-400'}>{alert.probability}% likely</span>
                        <span className="text-slate-300">{alert.impact}</span>
                      </div>
                      <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: `${alert.probability}%`, background: alert.probability > 70 ? '#f87171' : alert.probability > 50 ? '#fbbf24' : '#34d399' }}></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Actuarial Sensitivity Analysis */}
            <div className="bg-white dark:bg-surface-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-2">📊 Sensitivity Analysis</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">Actuarial Stress Testing & Resilience Metrics</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {sensitivityAnalysis.map((item, i) => (
                  <div key={i} className="p-4 rounded-xl bg-slate-50 dark:bg-surface-950 border border-slate-100 dark:border-slate-800">
                    <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">{item.factor}</div>
                    <div className="flex justify-between items-end">
                      <div className="text-sm font-bold text-slate-900 dark:text-white">{item.impact}</div>
                      <div className={`text-[10px] font-black px-1.5 py-0.5 rounded border ${item.color === 'emerald' ? 'bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400' : item.color === 'blue' ? 'bg-blue-50 text-blue-600 border-blue-200 dark:bg-blue-500/10 dark:text-blue-400' : 'bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400'}`}>
                        {item.resilience}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* AI Model Strategy & Performance */}
        <div className="bg-white dark:bg-surface-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm mb-6">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-2">🧠 AI Model Strategy & Evaluation</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">Technical Transparency — Datasets & Performance Metrics</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {modelMetrics.map((model, i) => (
              <div key={i} className="relative p-5 rounded-2xl bg-slate-50 dark:bg-surface-950 border border-slate-100 dark:border-slate-800 group overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-brand-500/5 rounded-full translate-x-1/2 -translate-y-1/2 group-hover:scale-150 transition-transform duration-500"></div>
                <div className="flex justify-between items-start mb-4 relative z-10">
                  <h4 className="font-bold text-slate-800 dark:text-slate-200 leading-tight">{model.name}</h4>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-widest ${model.status === 'Optimal' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'}`}>{model.status}</span>
                </div>
                <div className="flex items-end gap-2 mb-2 relative z-10">
                  <span className="text-2xl font-black text-slate-900 dark:text-white">{model.value}</span>
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">{model.metric}</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 italic relative z-10">{model.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Fraud Alerts Table */}
        <div className="bg-white dark:bg-surface-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm mt-6 overflow-hidden">
          <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">🚨 Live Fraud & Anomaly Alerts</h3>
            <span className="px-2.5 py-1 bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400 rounded-md text-xs font-bold animate-pulse">
              3 Active
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-surface-950/50 border-b border-slate-200 dark:border-slate-800">
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Type</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Zone</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Crowd Reports</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-center">Signal Health</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Time</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {recentFraudAlerts.map((alert) => (
                  <tr key={alert.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-colors">
                    <td className="px-6 py-4">
                      <span className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                        {alert.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">{alert.zone}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Users size={14} className="text-slate-400" />
                        <span className="text-sm font-bold text-slate-900 dark:text-white">{alert.workers * 12}+</span>
                        <span className="text-[10px] text-slate-400">Verifications</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex flex-col items-center gap-1">
                        <div className="flex gap-1">
                          {[1,2,3,4,5].map(i => (
                            <div key={i} className={`h-1.5 w-3 rounded-full ${i <= (alert.confidence === 'HIGH' ? 5 : alert.confidence === 'MEDIUM' ? 3 : 2) ? 'bg-emerald-500' : 'bg-slate-200 dark:bg-surface-800'}`}></div>
                          ))}
                        </div>
                        <span className="text-[9px] font-black uppercase text-slate-400 tracking-tighter">Consensus Core</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500 dark:text-slate-500">{alert.time}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${alert.status === 'investigating' ? 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400' : alert.status === 'confirmed' ? 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400' : 'bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400'}`}>
                        {alert.status === 'investigating' ? <Eye size={12} /> : alert.status === 'confirmed' ? <AlertTriangle size={12} /> : <Shield size={12} />}
                        {alert.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
