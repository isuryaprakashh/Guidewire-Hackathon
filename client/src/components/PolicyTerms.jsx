import React from 'react';
import { X, ShieldAlert, AlertOctagon, Info } from 'lucide-react';

export default function PolicyTerms({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-surface-900 w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800 animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-surface-950/50">
          <div className="flex items-center gap-2">
            <ShieldAlert className="text-indigo-500" size={20} />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">GigShield AI — Standard Policy Terms</h2>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full transition-colors text-slate-500"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 max-h-[70vh] overflow-y-auto">
          <section className="mb-6">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-3 flex items-center gap-2">
              <Info size={16} className="text-blue-500" />
              Coverage Scope
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
              This policy provides parametric income protection specifically for verified external disruptions including extreme weather, floods, severe pollution (AQI &gt; 400), and state-mandated curfews.
            </p>
          </section>

          <section className="mb-6">
            <h3 className="text-sm font-bold text-red-500 uppercase tracking-wider mb-3 flex items-center gap-2">
              <AlertOctagon size={16} />
              Standard Exclusions (Crucial)
            </h3>
            <div className="space-y-4">
              <div className="bg-red-50 dark:bg-red-500/5 p-4 rounded-2xl border border-red-100 dark:border-red-500/10">
                <h4 className="text-sm font-bold text-red-600 dark:text-red-400 mb-1">1. War & Civil Unrest</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Loss of income caused by act of war (whether declared or not), invasion, foreign enemy acts, hostilities, or widespread civil commotion.
                </p>
              </div>

              <div className="bg-red-50 dark:bg-red-500/5 p-4 rounded-2xl border border-red-100 dark:border-red-500/10">
                <h4 className="text-sm font-bold text-red-600 dark:text-red-400 mb-1">2. Pandemics & Biological Threats</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Losses resulting from large-scale health emergencies, pandemics (as declared by WHO/State), or biological contamination, unless explicitly covered via a specialized rider.
                </p>
              </div>

              <div className="bg-red-50 dark:bg-red-500/5 p-4 rounded-2xl border border-red-100 dark:border-red-500/10">
                <h4 className="text-sm font-bold text-red-600 dark:text-red-400 mb-1">3. Nuclear & Chemical Radiation</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Disruptions caused by ionizing radiation, nuclear accidents, or chemical leaks that lead to zone evacuations or state-mandated shutdowns.
                </p>
              </div>

              <div className="bg-red-50 dark:bg-red-500/5 p-4 rounded-2xl border border-red-100 dark:border-red-500/10">
                <h4 className="text-sm font-bold text-red-600 dark:text-red-400 mb-1">4. Terrorism</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Any act of terrorism including the use of force or violence for political, religious, or ideological purposes.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-2">Verification & Fraud</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 italic">
              All claims are subject to the **Multi-Layer Behavioral Verification (MLBV)** system. Any attempt to spoof location or simulate platform activity will result in permanent policy cancellation and loss of accumulated trust scores.
            </p>
          </section>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 dark:bg-surface-950 border-t border-slate-100 dark:border-slate-800 flex justify-end">
          <button 
            onClick={onClose}
            className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold transition-all shadow-lg shadow-indigo-200 dark:shadow-none"
          >
            I Understand
          </button>
        </div>
      </div>
    </div>
  );
}
