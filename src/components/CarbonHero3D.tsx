'use client';

import React, { useRef } from 'react';

export const CarbonHero3D: React.FC = () => {
  return (
    <div className="relative w-full h-80 lg:h-full bg-gradient-to-br from-brand-navy via-slate-900 to-brand-blue/20 rounded-xl overflow-hidden shadow-2xl border border-slate-800 flex items-center justify-center p-8">
      {/* Background Graphic Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#0284c7_1px,transparent_1px)] [background-size:16px_16px] opacity-20 pointer-events-none" />

      {/* 3D Granules Visual Simulation */}
      <div className="relative z-10 text-center">
        <div className="w-24 h-24 mx-auto mb-4 relative">
          <div className="absolute inset-0 bg-brand-cyan/20 rounded-full blur-xl animate-pulse-cyan" />
          <div className="w-full h-full border-2 border-brand-cyan/50 rounded-2xl rotate-45 flex items-center justify-center bg-brand-navy/80 shadow-2xl">
            <div className="-rotate-45 font-black text-2xl text-brand-cyan tracking-tighter">
              C<span className="text-xs align-super font-normal text-white">6</span>
            </div>
          </div>
        </div>

        <h3 className="text-white font-bold text-lg tracking-wide uppercase">Interactive Micro-Pore 3D Structure</h3>
        <p className="text-xs text-slate-300 max-width-xs mx-auto mt-2 leading-relaxed">
          ASTM-certified activated carbon lattice with high specific surface area (&gt; 1050 m²/g) &amp; microporous iodine adsorption capacity.
        </p>

        <div className="grid grid-cols-2 gap-3 mt-6 text-left">
          <div className="bg-brand-navy/60 backdrop-blur p-3 rounded border border-slate-700">
            <span className="text-[10px] text-brand-cyan uppercase font-bold tracking-wider block">Iodine Value</span>
            <span className="text-sm font-extrabold text-white">600 – 1100 mg/g</span>
          </div>
          <div className="bg-brand-navy/60 backdrop-blur p-3 rounded border border-slate-700">
            <span className="text-[10px] text-brand-cyan uppercase font-bold tracking-wider block">Hardness</span>
            <span className="text-sm font-extrabold text-white">&gt; 98% Ball-Pan</span>
          </div>
        </div>
      </div>
    </div>
  );
};
