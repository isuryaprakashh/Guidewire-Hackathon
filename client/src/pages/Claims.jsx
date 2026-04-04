import { useEffect, useState } from 'react';
import { CheckCircle, Clock, XCircle, AlertTriangle, CloudRain, Thermometer, Wind, Shield } from 'lucide-react';
import { API_URL } from '../config';
const claimsData = [
  {
    id: 'CLM-2026-0847',
    date: 'March 19, 2026',
    trigger: 'Heavy Rainfall',
    triggerIcon: 'rain',
    zone: 'Andheri, Mumbai',
    status: 'approved',
    amount: '₹600',
    confidence: 94,
    timeline: [
      { time: '10:15 AM', event: 'Trigger detected: Rainfall >64mm/hr in Andheri zone', type: 'trigger' },
      { time: '10:16 AM', event: 'MLBV verification initiated — 5 signals analyzed', type: 'verify' },
      { time: '10:18 AM', event: 'Confidence score: 94/100 — Auto-approved', type: 'approve' },
      { time: '10:22 AM', event: 'Payout of ₹600 credited to UPI: ravi@paytm', type: 'payout' },
    ]
  },
  {
    id: 'CLM-2026-0791',
    date: 'March 12, 2026',
    trigger: 'Severe AQI',
    triggerIcon: 'aqi',
    zone: 'Andheri, Mumbai',
    status: 'approved',
    amount: '₹480',
    confidence: 87,
    timeline: [
      { time: '2:00 PM', event: 'Trigger detected: AQI >400 for 4+ hours', type: 'trigger' },
      { time: '2:01 PM', event: 'MLBV verification — checking weather consensus', type: 'verify' },
      { time: '2:04 PM', event: 'Confidence score: 87/100 — Auto-approved', type: 'approve' },
      { time: '2:10 PM', event: 'Payout of ₹480 credited to UPI', type: 'payout' },
    ]
  },
  {
    id: 'CLM-2026-0756',
    date: 'March 6, 2026',
    trigger: 'Flooding',
    triggerIcon: 'flood',
    zone: 'Andheri, Mumbai',
    status: 'review',
    amount: '₹840',
    confidence: 62,
    timeline: [
      { time: '9:30 AM', event: 'Trigger detected: Flood alert active >2 hours', type: 'trigger' },
      { time: '9:31 AM', event: 'MLBV verification — anomaly detected in sensor data', type: 'verify' },
      { time: '9:33 AM', event: 'Confidence score: 62/100 — Sent to fast-track review', type: 'review' },
      { time: '10:45 AM', event: 'Manual review: Approved — weather data confirmed', type: 'approve' },
      { time: '10:50 AM', event: 'Payout of ₹840 credited to UPI', type: 'payout' },
    ]
  },
  {
    id: 'CLM-2026-0698',
    date: 'February 28, 2026',
    trigger: 'GPS Anomaly',
    triggerIcon: 'flag',
    zone: 'Andheri, Mumbai',
    status: 'denied',
    amount: '₹0',
    confidence: 15,
    timeline: [
      { time: '3:00 PM', event: 'Claim submitted manually for heavy rain', type: 'trigger' },
      { time: '3:01 PM', event: 'MLBV: Device sensors show stationary indoor pattern', type: 'verify' },
      { time: '3:01 PM', event: 'MLBV: Cell tower mismatch — Borivali towers, not Andheri', type: 'verify' },
      { time: '3:02 PM', event: 'Confidence score: 15/100 — Flagged for investigation', type: 'flag' },
      { time: '3:30 PM', event: 'Claim denied: Location spoofing detected', type: 'deny' },
    ]
  },
];

export default function Claims() {
  const [exclusionClaim, setExclusionClaim] = useState(null);
  const [exclusionError, setExclusionError] = useState('');

  useEffect(() => {
    const runExclusionDemo = async () => {
      try {
        setExclusionError('');
        const token = localStorage.getItem('gigshield_token');
        if (!token) {
          setExclusionError('Login required to run live exclusion demo.');
          return;
        }
        const res = await fetch(`${API_URL}/claims/trigger`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
          body: JSON.stringify({
            zone: '400053',
            triggerType: 'War-related curfew in city',
            riskType: 'war',
            category: 'man-made catastrophe',
            trustScore: 60,
          }),
        });
        const data = await res.json();
        if (data?.success && data.claim?.status === 'denied' && data.claim?.statusReason) {
          setExclusionClaim(data.claim);
        } else {
          setExclusionError('Could not demonstrate policy exclusion from API.');
        }
      } catch (err) {
        setExclusionError('Failed to reach claims API for exclusion demo.');
      }
    };

    runExclusionDemo();
  }, []);

  const getTriggerIcon = (type) => {
    switch (type) {
      case 'rain': return <CloudRain size={18} />;
      case 'aqi': return <Wind size={18} />;
      case 'flood': return <AlertTriangle size={18} />;
      default: return <Shield size={18} />;
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'approved': return <span className="badge badge-success"><CheckCircle size={12} /> Approved</span>;
      case 'review': return <span className="badge badge-warning"><Clock size={12} /> Reviewed</span>;
      case 'denied': return <span className="badge badge-danger"><XCircle size={12} /> Denied</span>;
      default: return null;
    }
  };

  const getTimelineIcon = (type) => {
    switch (type) {
      case 'trigger': return '🎯';
      case 'verify': return '🔍';
      case 'approve': return '✅';
      case 'payout': return '💰';
      case 'review': return '⏳';
      case 'flag': return '🚩';
      case 'deny': return '❌';
      case 'info': return '💡';
      default: return '•';
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-12 bg-slate-50 dark:bg-surface-950 px-4 animate-fade-in">
      <div className="max-w-5xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Claims History</h1>
            <p className="text-slate-500 dark:text-slate-400">Track your automatic payouts and verifications</p>
          </div>
          
          <div className="flex bg-white dark:bg-surface-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm divide-x divide-slate-100 dark:divide-slate-800">
            <div className="px-6 py-4 text-center">
              <span className="block text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-600 to-cyan-500">4</span>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Total Claims</span>
            </div>
            <div className="px-6 py-4 text-center">
              <span className="block text-2xl font-bold text-emerald-500">₹1,920</span>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Total Paid</span>
            </div>
            <div className="px-6 py-4 text-center">
              <span className="block text-2xl font-bold text-brand-500">75%</span>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Auto-Approved</span>
            </div>
          </div>
        </div>

        {/* Live Policy Exclusion (API Demo) */}
        {exclusionClaim && (
          <div className="mb-8 glass-card border border-red-200 dark:border-red-500/40 bg-red-50/60 dark:bg-red-500/5">
            <div className="p-5 md:p-6 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-500/20 flex items-center justify-center text-red-600 dark:text-red-400">
                    <XCircle size={20} />
                  </div>
                  <div>
                    <h2 className="text-base md:text-lg font-bold text-slate-900 dark:text-white">
                      Latest AI Claim Decision — Policy Exclusion
                    </h2>
                    <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400">
                      This claim was automatically rejected because it falls under an excluded peril ({exclusionClaim.exclusionRisk}).
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-wider bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300">
                  Policy Exclusion
                </span>
              </div>

            <div className="mt-3 text-xs md:text-sm text-slate-700 dark:text-slate-300">
              <p className="font-semibold mb-1">Reason:</p>
              <p>{exclusionClaim.statusReason}</p>
            </div>

            {typeof exclusionClaim.aiExplanation === 'string' && exclusionClaim.aiExplanation.trim() !== '' && (
              <div className="mt-3 text-xs md:text-sm text-slate-700 dark:text-slate-300 rounded-lg bg-white/60 dark:bg-surface-900/40 border border-slate-200/80 dark:border-slate-700/80 px-3 py-2.5">
                <p className="font-semibold mb-1 text-slate-800 dark:text-slate-200">AI explanation</p>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{exclusionClaim.aiExplanation}</p>
              </div>
            )}

            <div className="mt-4 border-t border-red-100 dark:border-red-500/20 pt-3 text-xs md:text-sm text-slate-500 dark:text-slate-400">
              <p>
                Trigger:&nbsp;
                <span className="font-medium text-slate-800 dark:text-slate-100">
                  {exclusionClaim.trigger}
                </span>
                &nbsp; • Zone:&nbsp;
                <span className="font-mono">{exclusionClaim.zone}</span>
                {typeof exclusionClaim.confidenceScore === 'number' && (
                  <>
                    &nbsp; • Explanation confidence:&nbsp;
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      {exclusionClaim.confidenceScore}%
                    </span>
                  </>
                )}
              </p>
            </div>
            </div>
          </div>
        )}

        {exclusionError && (
          <div className="mb-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-surface-900 px-4 py-3 text-xs md:text-sm text-slate-500 dark:text-slate-400">
            {exclusionError}
          </div>
        )}

        {/* Claims List */}
        <div className="space-y-6">
          {claimsData.map((claim) => (
            <div key={claim.id} className={`glass-card overflow-hidden transition-all hover:shadow-lg border-l-4 ${claim.status === 'approved' ? 'border-l-emerald-500' : claim.status === 'denied' ? 'border-l-red-500' : 'border-l-amber-500'}`}>
              
              {/* Card Header (Clickable/Always visible) */}
              <div className="p-5 md:p-6 flex flex-col sm:flex-row justify-between sm:items-center gap-4 bg-white dark:bg-surface-900 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-sm ${claim.status === 'approved' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400' : claim.status === 'review' ? 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400' : 'bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400'}`}>
                    {getTriggerIcon(claim.triggerIcon)}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">{claim.trigger}</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{claim.date} <span className="mx-1.5">•</span> {claim.zone}</p>
                  </div>
                </div>
                
                <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 border-t sm:border-t-0 border-slate-100 dark:border-slate-800 pt-3 sm:pt-0 mt-2 sm:mt-0">
                  <div className={`text-xl font-bold ${claim.status === 'denied' ? 'text-slate-400 dark:text-slate-500' : 'text-slate-900 dark:text-white'}`}>
                    {claim.amount}
                  </div>
                  <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${claim.status === 'approved' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400' : claim.status === 'review' ? 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400' : 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400'}`}>
                    {getStatusBadge(claim.status)}
                  </div>
                </div>
              </div>

              {/* Card Body (Timeline) */}
              <div className="bg-slate-50 dark:bg-surface-950 p-5 md:p-6 border-t border-slate-100 dark:border-slate-800">
                <div className="flex justify-between items-center mb-6 text-sm">
                  <span className="font-mono text-slate-500 dark:text-slate-400">ID: {claim.id}</span>
                  <span className="bg-white dark:bg-surface-900 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm text-slate-700 dark:text-slate-300 font-medium">
                    AI Confidence: <strong className={`font-bold ${claim.confidence >= 80 ? 'text-emerald-500' : claim.confidence >= 50 ? 'text-amber-500' : 'text-red-500'}`}>{claim.confidence}/100</strong>
                  </span>
                </div>
                
                <div className="relative pl-6 space-y-6 before:absolute before:inset-0 before:ml-[11px] before:w-[2px] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:bg-slate-200 dark:before:bg-slate-800 before:h-full before:rounded-full">
                  {claim.timeline.map((event, idx) => (
                    <div key={idx} className="relative flex items-start group">
                      <div className="absolute -left-6 bg-slate-50 dark:bg-surface-950 border-2 border-slate-200 dark:border-slate-700 w-6 h-6 rounded-full flex items-center justify-center z-10 text-[10px] group-hover:scale-110 transition-transform shadow-sm">
                        {getTimelineIcon(event.type)}
                      </div>
                      <div className="ml-3">
                        <span className="block text-xs font-bold text-slate-400 dark:text-slate-500 mb-1">{event.time}</span>
                        <span className={`block text-sm font-medium ${event.type === 'deny' || event.type === 'flag' ? 'text-red-600 dark:text-red-400' : event.type === 'approve' || event.type === 'payout' ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-700 dark:text-slate-300'} leading-relaxed`}>
                          {event.event}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
            </div>
          ))}
        </div>
        
      </div>
    </div>
  );
}
