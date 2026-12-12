'use client';

import React from 'react';
import Link from 'next/link';
import { MarketingStudio } from '@/components/MarketingStudio';

export default function MarketingAdminPage() {
  return (
    <div className="min-h-screen bg-brand-navy text-white flex flex-col font-sans">
      <header className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-brand-blue text-white rounded flex items-center justify-center font-black text-base shadow">
            DC
          </div>
          <div>
            <h1 className="font-extrabold text-sm uppercase tracking-wider text-brand-cyan">AI MARKETING STUDIO</h1>
            <p className="text-[10px] text-slate-400">Campaign Automation &amp; Approval Engine</p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs">
          <Link href="/admin/crm" className="hover:text-brand-cyan text-slate-300 font-semibold">📊 Sales CRM</Link>
          <Link href="/admin/knowledge" className="hover:text-brand-cyan text-slate-300 font-semibold">📚 RAG Knowledge</Link>
          <Link href="/" className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded font-bold">
            ← Public Website
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto w-full px-6 py-8 flex-1 text-slate-900">
        <MarketingStudio />
      </main>
    </div>
  );
}
