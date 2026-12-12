'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { CarbonHero3D } from '@/components/CarbonHero3D';
import { ProductCatalog, ProductItem } from '@/components/ProductCatalog';
import { ProductDetailModal } from '@/components/ProductDetailModal';
import { AiProductFinder } from '@/components/AiProductFinder';
import { AiChatbot } from '@/components/AiChatbot';
import { LeadForm } from '@/components/LeadForm';

export default function HomePage() {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [activeLeadProduct, setActiveLeadProduct] = useState('Coconut Shell Activated Carbon');
  const [faqOpen, setFaqOpen] = useState<Record<number, boolean>>({});

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const toggleFaq = (idx: number) => {
    setFaqOpen(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className="min-h-screen bg-brand-lightBg text-brand-navy flex flex-col font-sans">
      {/* Sticky Blue & White Navbar */}
      <Navbar 
        onOpenCrm={() => window.location.href = '/admin/crm'}
        onOpenQuote={() => scrollToSection('quote-section')}
        onOpenAi={() => scrollToSection('finder-section')}
      />

      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-b from-brand-navy via-slate-900 to-brand-navy text-white pt-16 pb-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-brand-blue/20 border border-brand-cyan/40 px-3 py-1 rounded-full text-xs font-bold uppercase text-brand-cyan tracking-wider">
              <span className="w-2 h-2 bg-brand-cyan rounded-full animate-ping" />
              DIRECT B2B FACTORY MANUFACTURER
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-none uppercase">
              ENGINEERED FOR <br />
              <span className="text-brand-cyan">CLEANER WATER.</span> <br />
              <span className="text-brand-sky">CLEANER AIR.</span> <br />
              BETTER INDUSTRY.
            </h1>

            <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed font-normal">
              Manufacturer and exporter of ASTM-tested Coconut Shell Activated Carbon (600–1100 Iodine), Bituminous Coal Carbon, Silica Sand, Anthracite, and water treatment filtration media.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button 
                onClick={() => scrollToSection('quote-section')}
                className="bg-brand-blue hover:bg-brand-blueHover text-white px-7 py-3.5 rounded text-xs font-bold uppercase tracking-wider transition-all shadow-lg hover:shadow-cyan-500/20"
              >
                Request a Quote →
              </button>
              <button 
                onClick={() => scrollToSection('finder-section')}
                className="border border-slate-600 hover:border-brand-cyan text-white hover:text-brand-cyan px-7 py-3.5 rounded text-xs font-bold uppercase tracking-wider transition-all"
              >
                Find the Right Product →
              </button>
            </div>

            {/* Trust Indicator Bar */}
            <div className="pt-8 border-t border-slate-800 flex flex-wrap gap-6 text-[11px] font-bold uppercase tracking-widest text-slate-400">
              <span>Manufacturer &amp; Exporter</span>
              <span>•</span>
              <span>Tested Quality</span>
              <span>•</span>
              <span>Pan India Delivery</span>
              <span>•</span>
              <span>Technical Support</span>
            </div>
          </div>

          <div className="lg:col-span-5 h-full">
            <CarbonHero3D />
          </div>
        </div>
      </section>

      {/* EDITORIAL INTRODUCTION (LIGHT BLUE & WHITE) */}
      <section className="py-20 px-6 bg-white border-b border-brand-borderLight">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            <span className="text-xs font-bold text-brand-blue uppercase tracking-widest">EDITORIAL OVERVIEW</span>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-brand-navy tracking-tight leading-tight">
              Filtration media engineered around your application.
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Dynamic Carbons manufactures and supplies activated carbon and water-treatment filtration media for industrial, commercial and municipal environmental applications across India and international export markets.
            </p>
            <button 
              onClick={() => scrollToSection('products-section')}
              className="inline-flex items-center gap-2 border-b-2 border-brand-blue text-brand-blue font-bold text-xs uppercase tracking-wider py-1 hover:text-brand-blueHover transition-colors"
            >
              Explore Product Range →
            </button>
          </div>

          <div className="rounded-xl overflow-hidden shadow-xl border border-slate-200">
            <img src="/assets/brand-hero.png" alt="Dynamic Carbons Infrastructure" className="w-full h-80 object-cover" />
          </div>
        </div>
      </section>

      {/* PRODUCT CATALOG SECTION */}
      <section className="py-20 px-6 bg-brand-lightBg" id="products-section">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-brand-blue uppercase tracking-widest">OUR SUPPLY RANGE</span>
              <h2 className="text-3xl font-black text-brand-navy uppercase mt-1">WHAT WE SUPPLY</h2>
            </div>
            <p className="text-xs text-slate-500 max-w-md">Filtration media engineered for demanding industrial water and gas treatment systems.</p>
          </div>

          <ProductCatalog 
            onSelectProduct={prod => setSelectedProduct(prod)}
            onOpenQuoteForProd={name => { setActiveLeadProduct(name); scrollToSection('quote-section'); }}
          />
        </div>
      </section>

      {/* AI PRODUCT FINDER WIZARD */}
      <section className="py-20 px-6 bg-brand-navy" id="finder-section">
        <div className="max-w-5xl mx-auto">
          <AiProductFinder 
            onSelectProductQuote={name => { setActiveLeadProduct(name); scrollToSection('quote-section'); }}
          />
        </div>
      </section>

      {/* APPLICATIONS SHOWCASE */}
      <section className="py-20 px-6 bg-white border-y border-brand-borderLight" id="applications-section">
        <div className="max-w-7xl mx-auto space-y-12">
          <div>
            <span className="text-xs font-bold text-brand-blue uppercase tracking-widest">REAL-WORLD SOLUTIONS</span>
            <h2 className="text-3xl font-black text-brand-navy uppercase mt-1">BUILT FOR REAL-WORLD APPLICATIONS</h2>
          </div>

          <div className="divide-y divide-slate-200">
            {[
              { num: '01', title: 'WATER TREATMENT', desc: 'Activated carbon & graded media for municipal drinking water, RO pretreatment & swimming pools.' },
              { num: '02', title: 'WASTEWATER & ETP', desc: 'High mesopore coal carbon for BOD/COD reduction & industrial effluent purification.' },
              { num: '03', title: 'AIR & GAS PURIFICATION', desc: '4mm pelletized carbon for VOC adsorption, solvent recovery, and odor control canisters.' },
              { num: '04', title: 'INDUSTRIAL FILTRATION', desc: 'Multi-grade silica sand, filter sand, pebbles, and anthracite for high-rate dual media filters.' },
              { num: '05', title: 'GOLD RECOVERY', desc: 'High-hardness coconut carbon with low attrition rates for CIP/CIL gold extraction circuits.' },
              { num: '06', title: 'FOOD & BEVERAGE', desc: 'Food-grade PAC and GAC for sugar syrup decolorization, edible oil processing & spirits.' }
            ].map(app => (
              <div 
                key={app.num} 
                onClick={() => scrollToSection('quote-section')}
                className="py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50 px-4 rounded transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-6">
                  <span className="text-lg font-black text-brand-blue">{app.num}</span>
                  <h3 className="text-lg font-extrabold text-brand-navy uppercase tracking-tight">{app.title}</h3>
                </div>
                <p className="text-xs text-slate-600 max-w-lg">{app.desc}</p>
                <span className="text-xs font-bold text-brand-blue uppercase tracking-wider">EXPLORE →</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUALITY & TESTING LAB */}
      <section className="py-20 px-6 bg-brand-lightBg" id="quality-section">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-xs font-bold text-brand-blue uppercase tracking-widest">VERIFIED INFRASTRUCTURE</span>
            <h2 className="text-3xl font-black text-brand-navy uppercase">QUALITY IS NOT A CLAIM. IT IS A PROCESS.</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Dynamic Carbons enforces strict ASTM testing protocols prior to dispatch. Certificate of Analysis (COA) is issued per shipment.
            </p>

            <table className="w-full text-xs text-left border-collapse bg-white rounded-lg overflow-hidden border border-slate-200 shadow-sm">
              <thead className="bg-brand-navy text-white text-[10px] uppercase tracking-wider">
                <tr>
                  <th className="p-3">Testing Parameter</th>
                  <th className="p-3">Standard Specification</th>
                  <th className="p-3">ASTM Standard</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-semibold text-slate-800">
                <tr><td className="p-3">Iodine Number</td><td className="p-3">600 – 1100 mg/g</td><td className="p-3">ASTM D4607</td></tr>
                <tr><td className="p-3">Ball-Pan Hardness</td><td className="p-3">&gt; 98% Min</td><td className="p-3">ASTM D3802</td></tr>
                <tr><td className="p-3">Moisture Content</td><td className="p-3">&lt; 5% Max</td><td className="p-3">ASTM D2867</td></tr>
                <tr><td className="p-3">Ash Content</td><td className="p-3">3% – 5% Max</td><td className="p-3">ASTM D2866</td></tr>
              </tbody>
            </table>
          </div>

          <div className="rounded-xl overflow-hidden shadow-xl border border-slate-200">
            <img src="/assets/company-details.png" alt="Dynamic Carbons Quality Laboratory" className="w-full h-96 object-cover" />
          </div>
        </div>
      </section>

      {/* TECHNICAL RESOURCES */}
      <section className="py-20 px-6 bg-white border-y border-brand-borderLight" id="resources-section">
        <div className="max-w-7xl mx-auto space-y-8">
          <div>
            <span className="text-xs font-bold text-brand-blue uppercase tracking-widest">TECHNICAL DOCUMENT CENTER</span>
            <h2 className="text-3xl font-black text-brand-navy uppercase mt-1">SPECIFICATIONS &amp; DATASHEETS</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { type: 'PDF', name: 'Dynamic Carbons Product Catalogue 2026', desc: 'Complete technical specifications for activated carbons and filter media.' },
              { type: 'TDS', name: 'Coconut Shell GAC Technical Data Sheet', desc: 'Detailed mesh size, iodine parameters, and bulk density specs.' },
              { type: 'MSDS', name: 'Activated Carbon Safety Data Sheet', desc: 'Safety handling, storage, and transport safety guidelines.' }
            ].map((doc, idx) => (
              <div key={idx} className="bg-brand-lightBg p-6 rounded-lg border border-slate-200 flex flex-col justify-between shadow-sm">
                <div>
                  <span className="bg-brand-blue text-white text-[10px] font-bold px-2 py-0.5 rounded tracking-wider uppercase inline-block mb-3">
                    {doc.type}
                  </span>
                  <h4 className="font-bold text-slate-900 text-sm mb-2">{doc.name}</h4>
                  <p className="text-xs text-slate-500 mb-6">{doc.desc}</p>
                </div>
                <button 
                  onClick={() => alert(`Downloading ${doc.name}...`)}
                  className="w-full border border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white py-2.5 rounded text-xs font-bold uppercase tracking-wider transition-all"
                >
                  Download Datasheet →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEAD GENERATION FORM */}
      <section className="py-20 px-6 bg-brand-lightBg" id="quote-section">
        <div className="max-w-7xl mx-auto">
          <LeadForm initialProduct={activeLeadProduct} />
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-20 px-6 bg-white border-t border-brand-borderLight" id="faq-section">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center">
            <span className="text-xs font-bold text-brand-blue uppercase tracking-widest">KNOWLEDGE BASE</span>
            <h2 className="text-3xl font-black text-brand-navy uppercase mt-1">FREQUENTLY ASKED QUESTIONS</h2>
          </div>

          <div className="space-y-4">
            {[
              { q: 'What activated carbon grades do you supply?', a: 'We supply Coconut Shell GAC (600–1100 mg/g Iodine), Bituminous Coal Carbon (850–950 Iodine), Powdered PAC (325 mesh), and 4mm Extruded Pellets for gas phase applications.' },
              { q: 'What is the Minimum Order Quantity (MOQ)?', a: 'Standard MOQ for commercial orders is 1 Metric Ton (1000 Kg). Sample quantities (25kg - 50kg) are available for laboratory trial and bed testing.' },
              { q: 'Do you supply filter sand, pebbles, and anthracite?', a: 'Yes, we process and supply graded quartz silica sand, support pebbles, high-carbon anthracite, and Manganese Dioxide (MnO₂) for iron removal filters.' },
              { q: 'Do you issue COA and TDS for every shipment?', a: 'Yes, every dispatch is accompanied by a batch Certificate of Analysis (COA) verified by our laboratory testing.' }
            ].map((faq, idx) => (
              <div key={idx} className="bg-brand-lightBg border border-slate-200 rounded-lg overflow-hidden">
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 text-left font-bold text-slate-900 text-sm flex justify-between items-center hover:bg-slate-100"
                >
                  <span>{faq.q}</span>
                  <span className="text-brand-blue text-lg">{faqOpen[idx] ? '−' : '+'}</span>
                </button>
                {faqOpen[idx] && (
                  <div className="p-5 pt-0 text-xs text-slate-600 leading-relaxed border-t border-slate-100">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-brand-navy text-slate-400 py-16 px-6 border-t border-slate-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="space-y-3">
            <h3 className="text-xl font-black text-white uppercase tracking-wider">DYNAMIC CARBONS</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Application-specific activated carbon and water treatment media for global industrial applications.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-4">Products</h4>
            <ul className="space-y-2 text-xs">
              <li><Link href="/products" className="hover:text-brand-cyan">Activated Carbon</Link></li>
              <li><Link href="/products" className="hover:text-brand-cyan">Silica Sand</Link></li>
              <li><Link href="/products" className="hover:text-brand-cyan">Filter Pebbles</Link></li>
              <li><Link href="/products" className="hover:text-brand-cyan">Anthracite Media</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-4">Applications</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#applications-section" className="hover:text-brand-cyan">Water Treatment</a></li>
              <li><a href="#applications-section" className="hover:text-brand-cyan">Wastewater ETP</a></li>
              <li><a href="#applications-section" className="hover:text-brand-cyan">Air Purification</a></li>
              <li><a href="#applications-section" className="hover:text-brand-cyan">Gold Recovery</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-4">Direct Contact</h4>
            <p className="text-xs text-white font-semibold mb-1">📞 +91 99724 82636</p>
            <p className="text-xs text-white font-semibold mb-4">📧 sales@dynamiccarbons.in</p>
            <button 
              onClick={() => scrollToSection('quote-section')}
              className="bg-brand-blue hover:bg-brand-blueHover text-white px-4 py-2 rounded text-xs font-bold uppercase"
            >
              Request Quote
            </button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between text-xs text-slate-500 gap-4">
          <div>© 2026 Dynamic Carbons Private Limited. All rights reserved.</div>
          <div>CIN: U20110KA2025PTC198390 | GSTIN: 29AALCD4340A1ZX</div>
        </div>
      </footer>

      {/* Product Detail Modal */}
      <ProductDetailModal 
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onOpenQuote={name => { setActiveLeadProduct(name); scrollToSection('quote-section'); }}
        onAskAi={() => scrollToSection('finder-section')}
      />

      {/* Floating AI Chatbot */}
      <AiChatbot />
    </div>
  );
}
