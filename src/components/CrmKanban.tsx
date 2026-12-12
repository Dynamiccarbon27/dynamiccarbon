'use client';

import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export interface LeadRecord {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  product: string;
  quantity: string;
  location: string;
  score: number;
  status: 'NEW LEAD' | 'AI QUALIFIED' | 'QUOTATION' | 'WON';
  created: string;
  summary: string;
}

const SEED_LEADS: LeadRecord[] = [
  {
    id: 'LEAD-9041',
    name: 'Siddharth Rao',
    company: 'Apex Pharma Utilities',
    email: 'siddharth@apexpharma.com',
    phone: '+91 98450 11234',
    product: 'Acid-Washed Coconut Shell Carbon',
    quantity: '5 Metric Tons',
    location: 'Hyderabad',
    score: 94,
    status: 'NEW LEAD',
    created: '2026-08-13 14:20',
    summary: 'High-intent lead requesting acid-washed carbon for WFI water system. Urgent timeline.'
  },
  {
    id: 'LEAD-9042',
    name: 'Ramesh Patel',
    company: 'Gujarat TexDye ETP Ltd',
    email: 'ramesh@texdye.co.in',
    phone: '+91 98251 44556',
    product: 'Coal-Based Activated Carbon',
    quantity: '20 Metric Tons',
    location: 'Surat',
    score: 88,
    status: 'AI QUALIFIED',
    created: '2026-08-13 11:05',
    summary: 'Bulk ETP requirement for textile dye COD reduction. Formal quote required.'
  },
  {
    id: 'LEAD-9043',
    name: 'Vikramjit Singh',
    company: 'Punjab Breweries',
    email: 'vikram@punjabbrew.com',
    phone: '+91 99150 99887',
    product: 'Powdered Activated Carbon (PAC)',
    quantity: '2 Metric Tons',
    location: 'Ludhiana',
    score: 82,
    status: 'QUOTATION',
    created: '2026-08-12 16:45',
    summary: 'PAC 325 mesh sample approved. Commercial quote dispatched.'
  },
  {
    id: 'LEAD-9044',
    name: 'Ketan Shah',
    company: 'Karnataka Water Infrastructure',
    email: 'ketan@kwi.gov.in',
    phone: '+91 98711 00998',
    product: 'Quartz Silica Sand & Filter Sand',
    quantity: '50 Metric Tons',
    location: 'Bengaluru',
    score: 96,
    status: 'WON',
    created: '2026-08-10 09:30',
    summary: 'Municipal rapid sand filter project contract awarded. PO confirmed.'
  }
];

const ANALYTICS_DATA = [
  { category: 'Coconut Carbon', leads: 42, revenue: 18.5 },
  { category: 'Coal Carbon', leads: 28, revenue: 12.2 },
  { category: 'Filter Sand', leads: 35, revenue: 8.4 },
  { category: 'Anthracite', leads: 19, revenue: 5.1 },
];

export const CrmKanban: React.FC = () => {
  const stages: ('NEW LEAD' | 'AI QUALIFIED' | 'QUOTATION' | 'WON')[] = ['NEW LEAD', 'AI QUALIFIED', 'QUOTATION', 'WON'];

  return (
    <div className="space-y-8">
      {/* Top Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-lg border border-brand-borderLight shadow-sm">
          <span className="text-[10px] font-extrabold uppercase text-slate-400 tracking-wider">Total Active Leads</span>
          <div className="text-2xl font-black text-brand-navy mt-1">248</div>
          <span className="text-[11px] text-emerald-600 font-bold">↑ 14% vs last week</span>
        </div>

        <div className="bg-white p-5 rounded-lg border border-brand-borderLight shadow-sm">
          <span className="text-[10px] font-extrabold uppercase text-slate-400 tracking-wider">AI Qualified (&gt;80)</span>
          <div className="text-2xl font-black text-brand-blue mt-1">73</div>
          <span className="text-[11px] text-slate-500 font-medium">92% Intent Confidence</span>
        </div>

        <div className="bg-white p-5 rounded-lg border border-brand-borderLight shadow-sm">
          <span className="text-[10px] font-extrabold uppercase text-slate-400 tracking-wider">Hot Leads</span>
          <div className="text-2xl font-black text-emerald-600 mt-1">21</div>
          <span className="text-[11px] text-emerald-600 font-bold">Immediate Follow-up</span>
        </div>

        <div className="bg-white p-5 rounded-lg border border-brand-borderLight shadow-sm">
          <span className="text-[10px] font-extrabold uppercase text-slate-400 tracking-wider">Pipeline Value</span>
          <div className="text-2xl font-black text-brand-navy mt-1">₹44.2 Lakhs</div>
          <span className="text-[11px] text-slate-500 font-medium">Q3 Active Pipeline</span>
        </div>
      </div>

      {/* Recharts Analytics Section */}
      <div className="bg-white p-6 rounded-lg border border-brand-borderLight shadow-sm">
        <h3 className="text-sm font-bold uppercase text-brand-navy tracking-wider mb-4">Product Demand &amp; Revenue Analytics (₹ Lakhs)</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={ANALYTICS_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="category" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} />
              <Tooltip />
              <Bar dataKey="leads" fill="#0284c7" name="Lead Volume" radius={[4, 4, 0, 0]} />
              <Bar dataKey="revenue" fill="#00e5ff" name="Pipeline Revenue (₹L)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Interactive Kanban Pipeline */}
      <div>
        <h3 className="text-sm font-bold uppercase text-brand-navy tracking-wider mb-4">Sales Kanban Pipeline Board</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {stages.map(stage => {
            const stageLeads = SEED_LEADS.filter(l => l.status === stage);
            return (
              <div key={stage} className="bg-slate-100 p-4 rounded-lg border border-slate-200 min-h-[300px]">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-black uppercase tracking-wider text-slate-700">{stage}</span>
                  <span className="bg-white px-2 py-0.5 rounded text-[10px] font-bold text-brand-blue shadow-sm">
                    {stageLeads.length}
                  </span>
                </div>

                <div className="space-y-3">
                  {stageLeads.map(lead => (
                    <div key={lead.id} className="bg-white p-4 rounded border border-slate-200 shadow-sm hover:shadow transition-shadow">
                      <div className="flex justify-between items-start mb-2">
                        <strong className="text-xs text-brand-navy font-bold">{lead.company}</strong>
                        <span className="text-[10px] font-extrabold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
                          {lead.score}/100
                        </span>
                      </div>
                      <p className="text-xs text-slate-800 font-medium mb-1">{lead.name}</p>
                      <p className="text-[11px] text-slate-500">{lead.product}</p>
                      <p className="text-[10px] text-brand-blue font-bold mt-2">{lead.quantity} • {lead.location}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
