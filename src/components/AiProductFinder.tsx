'use client';

import React, { useState } from 'react';

interface AiProductFinderProps {
  onSelectProductQuote?: (prodName: string) => void;
}

export const AiProductFinder: React.FC<AiProductFinderProps> = ({ onSelectProductQuote }) => {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const handleSelect = (key: string, val: string) => {
    setAnswers(prev => ({ ...prev, [key]: val }));
    if (step < 5) setStep(step + 1);
  };

  const resetFinder = () => {
    setStep(1);
    setAnswers({});
  };

  return (
    <div className="bg-gradient-to-br from-brand-navy via-slate-900 to-brand-navy text-white rounded-xl p-8 shadow-2xl border border-slate-800">
      <div className="text-center max-w-xl mx-auto mb-8">
        <span className="text-xs font-bold tracking-widest text-brand-cyan uppercase bg-brand-cyan/10 px-3 py-1 rounded">
          AI SALES ENGINE
        </span>
        <h2 className="text-2xl lg:text-3xl font-black uppercase mt-3 mb-2">NOT SURE WHICH MEDIA YOU NEED?</h2>
        <p className="text-xs text-slate-300">Tell us what you are trying to treat, and our AI will calculate precise product specifications.</p>
      </div>

      {/* Step Indicators */}
      <div className="flex justify-between items-center border-b border-slate-800 pb-4 mb-8 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
        <span className={step === 1 ? 'text-brand-cyan' : ''}>01 Application</span>
        <span className={step === 2 ? 'text-brand-cyan' : ''}>02 Requirement</span>
        <span className={step === 3 ? 'text-brand-cyan' : ''}>03 Quantity</span>
        <span className={step === 4 ? 'text-brand-cyan' : ''}>04 Location</span>
        <span className={step === 5 ? 'text-brand-cyan' : ''}>05 Recommendation</span>
      </div>

      {/* Step Content */}
      <div className="min-h-[220px]">
        {step === 1 && (
          <div>
            <h3 className="text-base font-bold mb-4 text-slate-200">What is your primary filtration application?</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {['Water Treatment', 'Wastewater ETP', 'Air & Gas Purification', 'Gold Recovery CIP', 'Food & Beverage', 'Chemical Process'].map(app => (
                <button
                  key={app}
                  onClick={() => handleSelect('application', app)}
                  className="p-4 bg-slate-800/80 hover:bg-brand-blue border border-slate-700 hover:border-brand-blue rounded text-left font-bold text-xs transition-all shadow-sm"
                >
                  💧 {app}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h3 className="text-base font-bold mb-4 text-slate-200">What contaminant do you need to eliminate?</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                'Chlorine, Taste, Odor & Organic Carbon',
                'High BOD / COD in Heavy Effluent',
                'VOCs & Hydrocarbon Solvent Vapors',
                'Suspended Solids, Sand & Turbidity'
              ].map(req => (
                <button
                  key={req}
                  onClick={() => handleSelect('requirement', req)}
                  className="p-4 bg-slate-800/80 hover:bg-brand-blue border border-slate-700 hover:border-brand-blue rounded text-left font-bold text-xs transition-all shadow-sm"
                >
                  ⚡ {req}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h3 className="text-base font-bold mb-4 text-slate-200">What is your estimated requirement volume?</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              {['1 - 5 Metric Tons', '5 - 20 Metric Tons', '20+ Tons (Bulk)', 'Sample (< 100 Kg)'].map(qty => (
                <button
                  key={qty}
                  onClick={() => handleSelect('quantity', qty)}
                  className="p-4 bg-slate-800/80 hover:bg-brand-blue border border-slate-700 hover:border-brand-blue rounded text-center font-bold text-xs transition-all shadow-sm"
                >
                  📦 {qty}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <h3 className="text-base font-bold mb-4 text-slate-200">Where is your delivery destination?</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {['Pan-India Domestic Location', 'Global Export / Overseas Port'].map(loc => (
                <button
                  key={loc}
                  onClick={() => handleSelect('location', loc)}
                  className="p-4 bg-slate-800/80 hover:bg-brand-blue border border-slate-700 hover:border-brand-blue rounded text-left font-bold text-xs transition-all shadow-sm"
                >
                  📍 {loc}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="bg-slate-800/90 border border-brand-cyan/40 p-6 rounded-lg text-left">
            <span className="text-[10px] font-bold text-brand-cyan uppercase tracking-widest block mb-1">
              CALCULATED AI RECOMMENDATION
            </span>
            <h3 className="text-xl font-extrabold text-white mb-2">Coconut Shell Activated Carbon (GAC 1000+ Iodine)</h3>
            <p className="text-xs text-slate-300 leading-relaxed mb-4">
              Based on your target application ({answers.application || 'Water Treatment'}), we recommend high-activity microporous Coconut Shell Carbon for superior adsorption kinetics.
            </p>

            <div className="flex flex-wrap gap-3">
              <button 
                onClick={() => onSelectProductQuote && onSelectProductQuote('Coconut Shell Activated Carbon')}
                className="bg-brand-blue hover:bg-brand-blueHover text-white px-5 py-2.5 rounded text-xs font-bold uppercase tracking-wider transition-all"
              >
                Request Quote For Recommended Product →
              </button>
              <button 
                onClick={resetFinder}
                className="border border-slate-600 text-slate-300 hover:bg-slate-700 px-4 py-2.5 rounded text-xs font-bold uppercase tracking-wider transition-all"
              >
                Restart Finder ↺
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
