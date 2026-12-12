'use client';

import React from 'react';
import Link from 'next/link';
import { CrmKanban } from '@/components/CrmKanban';

export default function CrmAdminPage() {
  return (
    <div className="min-h-screen bg-brand-navy text-white flex flex-col font-sans">
      {/* Top Admin Header */}
      <header className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-brand-blue text-white rounded flex items-center justify-center font-black text-base shadow">
            DC
          </div>
          <div>
            <h1 className="font-extrabold text-sm uppercase tracking-wider text-brand-cyan">DYNAMIC CARBONS CRM</h1>
            <p className="text-[10px] text-slate-400">Sales Command Center &amp; AI BI Engine</p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs">
          <Link href="/admin/marketing" className="hover:text-brand-cyan text-slate-300 font-semibold">✨ Marketing Studio</Link>
          <Link href="/admin/knowledge" className="hover:text-brand-cyan text-slate-300 font-semibold">📚 RAG Knowledge</Link>
          <Link href="/" className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded font-bold">
            ← Public Website
          </Link>
        </div>
      </header>

      {/* Main CRM Dashboard Content */}
      <main className="max-w-7xl mx-auto w-full px-6 py-8 flex-1 space-y-6 text-slate-900">
        <div className="flex justify-between items-center text-white">
          <div>
            <h2 className="text-2xl font-black uppercase">COMMAND CENTER OVERVIEW</h2>
            <p className="text-xs text-slate-400">Real-time B2B sales pipeline, AI lead scores, and revenue forecasts.</p>
          </div>
        </div>

        <CrmKanban />
      </main>
    </div>
  );
}
