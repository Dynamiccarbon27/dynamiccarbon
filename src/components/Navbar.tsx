'use client';

import React from 'react';
import Link from 'next/link';

interface NavbarProps {
  onOpenCrm?: () => void;
  onOpenQuote?: () => void;
  onOpenAi?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCrm, onOpenQuote, onOpenAi }) => {
  return (
    <>
      {/* Top System Strip */}
      <div className="bg-brand-navy text-slate-300 text-xs py-2 px-6 flex justify-between items-center border-b border-slate-800">
        <div className="flex items-center gap-3">
          <span className="bg-brand-blue/20 text-brand-cyan font-bold px-2 py-0.5 rounded text-[10px] tracking-wider uppercase">
            B2B ENTERPRISE INFRASTRUCTURE
          </span>
          <span className="hidden md:inline font-medium text-slate-300">
            Dynamic Carbons Private Limited | CIN: U20110KA2025PTC198390
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-slate-300">📞 Sales: <a href="tel:+919972482636" className="text-brand-cyan font-semibold hover:underline">+91 99724 82636</a></span>
          <button 
            onClick={onOpenCrm}
            className="bg-brand-blue hover:bg-brand-blueHover text-white px-3 py-1 rounded text-xs font-bold transition-all shadow-sm"
          >
            ⚡ Sales Command Center (CRM)
          </button>
        </div>
      </div>

      {/* Main Sticky Navbar (Blue & White Theme) */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-brand-borderLight shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-brand-blue text-white rounded flex items-center justify-center font-extrabold text-lg tracking-tighter shadow-md group-hover:scale-105 transition-transform">
              DC
            </div>
            <div>
              <h1 className="text-xl font-black text-brand-navy tracking-tight uppercase leading-none">
                Dynamic Carbons
              </h1>
              <p className="text-[11px] font-semibold text-brand-blue tracking-widest uppercase mt-0.5">
                Activated Carbon &amp; Water Media
              </p>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold text-slate-700">
            <Link href="#products-section" className="hover:text-brand-blue transition-colors">Products</Link>
            <Link href="/products" className="hover:text-brand-blue transition-colors">Catalog (Paginated)</Link>
            <Link href="#applications-section" className="hover:text-brand-blue transition-colors">Applications</Link>
            <Link href="#quality-section" className="hover:text-brand-blue transition-colors">Quality &amp; Lab</Link>
            <Link href="#resources-section" className="hover:text-brand-blue transition-colors">Resources</Link>
            <Link href="#faq-section" className="hover:text-brand-blue transition-colors">FAQ</Link>
          </nav>

          <div className="flex items-center gap-3">
            <button 
              onClick={onOpenAi}
              className="hidden sm:inline-flex border border-brand-blue text-brand-blue hover:bg-brand-blue/5 px-4 py-2 rounded.md text-xs font-bold tracking-wide uppercase transition-all"
            >
              ✦ AI Assistant
            </button>
            <button 
              onClick={onOpenQuote}
              className="bg-brand-blue hover:bg-brand-blueHover text-white px-5 py-2.5 rounded text-xs font-bold tracking-wide uppercase transition-all shadow-md hover:shadow-lg"
            >
              Request Quote
            </button>
          </div>
        </div>
      </header>
    </>
  );
};
