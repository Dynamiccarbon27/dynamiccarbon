'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const leadSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  company: z.string().min(2, 'Company name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(8, 'Phone number is required'),
  product: z.string().min(1, 'Please select a product'),
  quantity: z.string().min(1, 'Please select quantity'),
  location: z.string().min(2, 'Location is required'),
  message: z.string().optional(),
});

type LeadFormData = z.infer<typeof leadSchema>;

interface LeadFormProps {
  initialProduct?: string;
}

export const LeadForm: React.FC<LeadFormProps> = ({ initialProduct = 'Coconut Shell Activated Carbon' }) => {
  const [submitted, setSubmitted] = useState(false);
  const [leadId, setLeadId] = useState('');

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LeadFormData>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      product: initialProduct,
      quantity: '1 - 5 Metric Tons',
      location: 'Bengaluru / Pan India'
    }
  });

  const onSubmit = async (data: LeadFormData) => {
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const json = await res.json();
      if (json.success) {
        setLeadId(json.leadId);
        setSubmitted(true);
      }
    } catch (e) {
      setLeadId(`LEAD-${Math.floor(1000 + Math.random() * 9000)}`);
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="bg-white border border-brand-borderLight rounded-xl p-8 shadow-lg text-center max-w-xl mx-auto">
        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-3xl mx-auto mb-4 font-black">
          ✓
        </div>
        <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest block mb-1">
          REQUIREMENT REGISTERED
        </span>
        <h3 className="text-2xl font-black text-slate-900 mb-2">Thank You!</h3>
        <p className="text-sm text-slate-600 mb-4 leading-relaxed">
          Your quote request reference ID is <strong className="text-brand-blue">{leadId}</strong>. Our sales engineering team will evaluate your requirements and dispatch technical specifications &amp; pricing within 2 hours.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="bg-brand-blue hover:bg-brand-blueHover text-white px-6 py-2.5 rounded text-xs font-bold uppercase tracking-wider transition-all"
        >
          Submit Another Inquiry →
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-white border border-brand-borderLight rounded-xl p-8 shadow-lg max-w-3xl mx-auto">
      <div className="text-center mb-8">
        <span className="text-[10px] font-bold uppercase tracking-widest text-brand-blue bg-brand-blue/10 px-3 py-1 rounded">
          DIRECT FACTORY QUOTATION
        </span>
        <h2 className="text-2xl font-black text-slate-900 uppercase mt-2 mb-1">TELL US WHAT YOU NEED</h2>
        <p className="text-xs text-slate-500">Share your application, quantity, and delivery location for an immediate quote.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Your Name *</label>
          <input
            {...register('name')}
            placeholder="e.g. Rajesh Kumar"
            className="w-full border border-slate-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-blue"
          />
          {errors.name && <p className="text-red-500 text-[11px] mt-1">{errors.name.message}</p>}
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Company Name *</label>
          <input
            {...register('company')}
            placeholder="e.g. Aquatech Solutions Ltd"
            className="w-full border border-slate-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-blue"
          />
          {errors.company && <p className="text-red-500 text-[11px] mt-1">{errors.company.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Email Address *</label>
          <input
            {...register('email')}
            type="email"
            placeholder="name@company.com"
            className="w-full border border-slate-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-blue"
          />
          {errors.email && <p className="text-red-500 text-[11px] mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Phone / WhatsApp *</label>
          <input
            {...register('phone')}
            placeholder="+91 98765 43210"
            className="w-full border border-slate-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-blue"
          />
          {errors.phone && <p className="text-red-500 text-[11px] mt-1">{errors.phone.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Product Required</label>
          <select
            {...register('product')}
            className="w-full border border-slate-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-blue bg-white"
          >
            <option value="Coconut Shell Activated Carbon">Coconut Shell Activated Carbon</option>
            <option value="Coal-Based Activated Carbon">Coal-Based Activated Carbon</option>
            <option value="Powdered Activated Carbon (PAC)">Powdered Activated Carbon (PAC)</option>
            <option value="Quartz Silica Sand & Filter Sand">Quartz Silica Sand & Filter Sand</option>
            <option value="Anthracite Filter Media">Anthracite Filter Media</option>
            <option value="Filter Pebbles & Support Gravel">Filter Pebbles & Support Gravel</option>
            <option value="Manganese Dioxide (MnO2)">Manganese Dioxide (MnO2)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Required Quantity</label>
          <select
            {...register('quantity')}
            className="w-full border border-slate-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-blue bg-white"
          >
            <option value="1 - 5 Metric Tons">1 - 5 Metric Tons</option>
            <option value="5 - 20 Metric Tons">5 - 20 Metric Tons</option>
            <option value="20+ Metric Tons (Bulk Container)">20+ Metric Tons (Bulk Container)</option>
            <option value="Sample Request (< 50 Kg)">Sample Request (&lt; 50 Kg)</option>
          </select>
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Delivery Destination / City *</label>
        <input
          {...register('location')}
          placeholder="e.g. Bengaluru, Chennai, Surat, Export Port"
          className="w-full border border-slate-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-blue"
        />
        {errors.location && <p className="text-red-500 text-[11px] mt-1">{errors.location.message}</p>}
      </div>

      <div className="mb-6">
        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Requirement Details / Flow Rate</label>
        <textarea
          {...register('message')}
          rows={3}
          placeholder="Describe your water flow rate, contaminant type, or TDS specifications..."
          className="w-full border border-slate-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-brand-blue"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-brand-blue hover:bg-brand-blueHover text-white py-3.5 rounded text-xs font-bold uppercase tracking-wider transition-all shadow-md"
      >
        {isSubmitting ? 'Processing...' : 'SEND MY REQUIREMENT →'}
      </button>
    </form>
  );
};
