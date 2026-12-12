'use client';

import React, { useState } from 'react';

export const MarketingStudio: React.FC = () => {
  const [prompt, setPrompt] = useState('Coconut Shell Activated Carbon for Water Treatment & Gold Recovery');
  const [generated, setGenerated] = useState(false);
  const [approvalStatus, setApprovalStatus] = useState<'DRAFT' | 'APPROVED'>('DRAFT');

  const handleGenerate = () => {
    setGenerated(true);
    setApprovalStatus('DRAFT');
  };

  return (
    <div className="bg-white border border-brand-borderLight rounded-xl p-8 shadow-sm space-y-6">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-widest text-brand-blue bg-brand-blue/10 px-3 py-1 rounded">
          AI CAMPAIGN ENGINE
        </span>
        <h2 className="text-xl font-black text-brand-navy uppercase mt-2 mb-1">AI MARKETING &amp; ADVERTISING STUDIO</h2>
        <p className="text-xs text-slate-500">Generate B2B LinkedIn posts, cold email sequences, and Google Ad copy with human approval workflows.</p>
      </div>

      <div className="space-y-2">
        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Campaign Prompt</label>
        <div className="flex gap-2">
          <input
            type="text"
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
            className="flex-1 border border-slate-300 rounded px-4 py-2.5 text-sm focus:outline-none focus:border-brand-blue"
          />
          <button
            onClick={handleGenerate}
            className="bg-brand-blue hover:bg-brand-blueHover text-white px-6 py-2.5 rounded text-xs font-bold uppercase tracking-wider transition-all"
          >
            Generate Campaign ✨
          </button>
        </div>
      </div>

      {generated && (
        <div className="space-y-6 pt-4 border-t border-slate-200">
          <div className="flex justify-between items-center bg-slate-50 p-3 rounded border border-slate-200">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">Campaign Status:</span>
              <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded ${approvalStatus === 'APPROVED' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-800'}`}>
                {approvalStatus}
              </span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setApprovalStatus('APPROVED')}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1 rounded text-xs font-bold uppercase"
              >
                Approve Campaign ✓
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-50 p-5 rounded-lg border border-slate-200 space-y-2">
              <h4 className="text-xs font-bold uppercase text-brand-blue tracking-wider">LinkedIn B2B Post (Generated)</h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                🌊 High-purity water filtration starts with activated carbon engineered for high microporosity. At Dynamic Carbons, our Coconut Shell GAC achieves 1000+ Iodine mg/g with &gt;98% ball-pan hardness. Essential for RO pre-treatment &amp; municipal purity. Contact our sales engineering team for TDS datasheets. #ActivatedCarbon #WaterTreatment #B2BIndustrial
              </p>
            </div>

            <div className="bg-slate-50 p-5 rounded-lg border border-slate-200 space-y-2">
              <h4 className="text-xs font-bold uppercase text-brand-blue tracking-wider">Google Ad Copy (Search Campaign)</h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                <strong>Headline 1:</strong> Coconut Shell Carbon | 1000+ Iodine Mg/G<br />
                <strong>Headline 2:</strong> Direct Factory B2B Manufacturer<br />
                <strong>Description:</strong> ASTM Tested Activated Carbon &amp; Filter Media for Water &amp; ETP. Request Bulk Quotation &amp; TDS Datasheet.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
