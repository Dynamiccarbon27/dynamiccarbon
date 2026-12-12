'use client';

import React from 'react';
import Link from 'next/link';

export default function KnowledgeAdminPage() {
  return (
    <div className="min-h-screen bg-brand-navy text-white flex flex-col font-sans">
      <header className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-brand-blue text-white rounded flex items-center justify-center font-black text-base shadow">
            DC
          </div>
          <div>
            <h1 className="font-extrabold text-sm uppercase tracking-wider text-brand-cyan">RAG KNOWLEDGE BASE</h1>
            <p className="text-[10px] text-slate-400">Qdrant Vector Database Index Manager</p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs">
          <Link href="/admin/crm" className="hover:text-brand-cyan text-slate-300 font-semibold">📊 Sales CRM</Link>
          <Link href="/admin/marketing" className="hover:text-brand-cyan text-slate-300 font-semibold">✨ Marketing Studio</Link>
          <Link href="/" className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded font-bold">
            ← Public Website
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto w-full px-6 py-8 flex-1 space-y-6 text-slate-900">
        <div className="bg-white border border-brand-borderLight rounded-xl p-8 shadow-sm space-y-6">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-brand-blue bg-brand-blue/10 px-3 py-1 rounded">
              QDRANT VECTOR DATABASE
            </span>
            <h2 className="text-xl font-black text-brand-navy uppercase mt-2 mb-1">INDEXED TECHNICAL KNOWLEDGE</h2>
            <p className="text-xs text-slate-500">Document embeddings ingested into Qdrant for RAG-based AI Sales Assistant retrieval.</p>
          </div>

          <div className="space-y-3">
            {[
              { title: 'Coconut Shell GAC Technical Data Sheet (TDS)', type: 'PDF', status: 'INDEXED & ACTIVE', vectorCount: '1,420 Vectors' },
              { title: 'Bituminous Coal Carbon ETP Performance Guide', type: 'PDF', status: 'INDEXED & ACTIVE', vectorCount: '980 Vectors' },
              { title: 'ASTM Testing Standards (D4607 / D3802)', type: 'DOCX', status: 'INDEXED & ACTIVE', vectorCount: '640 Vectors' }
            ].map((doc, idx) => (
              <div key={idx} className="bg-brand-lightBg border border-slate-200 p-4 rounded-lg flex justify-between items-center">
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{doc.title}</h4>
                  <p className="text-xs text-slate-500">{doc.type} • {doc.vectorCount}</p>
                </div>
                <span className="text-[10px] font-extrabold bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded">
                  {doc.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
