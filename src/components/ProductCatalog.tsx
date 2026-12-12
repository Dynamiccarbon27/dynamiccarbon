'use client';

import React, { useState } from 'react';

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  form: string;
  meshSize: string;
  iodineNumber: string;
  hardness: string;
  bulkDensity: string;
  packaging: string;
  moq: string;
  applications: string[];
  image: string;
  description: string;
}

const SEED_PRODUCTS: ProductItem[] = [
  {
    id: 'prod-1',
    name: 'Coconut Shell Activated Carbon (GAC 8x30 / 12x40)',
    category: 'Coconut Carbon',
    form: 'Granular (GAC)',
    meshSize: '8x30 / 12x40 Mesh',
    iodineNumber: '600 - 1100 mg/g',
    hardness: 'Min 98%',
    bulkDensity: '0.48 - 0.52 g/cc',
    packaging: '25 Kg HDPE / 500 Kg Jumbo',
    moq: '1 Metric Ton',
    applications: ['Water Treatment', 'RO Pretreatment', 'Air Purification', 'Gold Recovery'],
    image: '/assets/card-granular.png',
    description: 'High-hardness microporous coconut carbon engineered for high-purity water filtration and precious metal leaching.'
  },
  {
    id: 'prod-2',
    name: 'Coal-Based Activated Carbon (Granular & Pellets)',
    category: 'Coal Carbon',
    form: 'Granular / 4mm Pellets',
    meshSize: '4x8 / 8x30 Mesh',
    iodineNumber: '850 - 950 mg/g',
    hardness: 'Min 95%',
    bulkDensity: '0.50 - 0.55 g/cc',
    packaging: '25 Kg HDPE / 500 Kg Jumbo',
    moq: '2 Metric Tons',
    applications: ['Wastewater ETP', 'Odor Control', 'Solvent Recovery', 'Industrial Filtration'],
    image: '/assets/card-pellets.png',
    description: 'High mesopore coal activated carbon optimal for BOD/COD organic removal in heavy industrial effluent streams.'
  },
  {
    id: 'prod-3',
    name: 'Powdered Activated Carbon (PAC 325 Mesh)',
    category: 'Powder Carbon',
    form: 'Fine Powder (PAC)',
    meshSize: 'Passes 325 Mesh (> 90%)',
    iodineNumber: '900 mg/g',
    hardness: 'N/A',
    bulkDensity: '0.38 - 0.45 g/cc',
    packaging: '25 Kg Laminated Bags',
    moq: '500 Kg',
    applications: ['Food & Beverage', 'Pharmaceutical', 'Chemical Process'],
    image: '/assets/card-powder.png',
    description: 'Ultra-fine PAC for rapid batch adsorption, sugar syrup decolorization, and municipal emergency dosing.'
  },
  {
    id: 'prod-4',
    name: 'Quartz Silica Sand & Filter Sand',
    category: 'Filter Media',
    form: 'Graded Sand',
    meshSize: '0.5mm - 1.0mm / 1.0mm - 2.0mm',
    iodineNumber: 'N/A (Purity > 98% SiO2)',
    hardness: 'Mohs 7',
    bulkDensity: '1.55 - 1.65 g/cc',
    packaging: '50 Kg HDPE Bags',
    moq: '3 Metric Tons',
    applications: ['Water Treatment', 'Industrial Filtration'],
    image: '/assets/card-silica.png',
    description: 'High-purity washed quartz sand for rapid sand pressure filters, removing suspended solids and turbidity.'
  },
  {
    id: 'prod-5',
    name: 'Anthracite Filter Media',
    category: 'Filter Media',
    form: 'Angular Granules',
    meshSize: '0.8mm - 1.6mm / 1.5mm - 2.5mm',
    iodineNumber: 'N/A (Fixed Carbon > 85%)',
    hardness: 'Mohs 3',
    bulkDensity: '0.85 - 0.95 g/cc',
    packaging: '25 Kg / 500 Kg Bags',
    moq: '2 Metric Tons',
    applications: ['Industrial Filtration', 'Dual Media Filters'],
    image: '/assets/card-anthracite.png',
    description: 'Premium sub-bituminous anthracite media for dual-media filtration, increasing filter run times and flow rates.'
  },
  {
    id: 'prod-6',
    name: 'Manganese Dioxide (MnO2 Iron Removal Media)',
    category: 'Filter Media',
    form: 'Granular Grains',
    meshSize: '8x16 / 10x20 Mesh',
    iodineNumber: 'N/A (MnO2 Content > 70%)',
    hardness: 'Mohs 5',
    bulkDensity: '1.9 - 2.1 g/cc',
    packaging: '25 Kg Bags',
    moq: '1 Metric Ton',
    applications: ['Water Treatment', 'Iron Removal'],
    image: '/assets/card-mno2.png',
    description: 'Catalytic MnO2 media for catalytic oxidation and precipitation of soluble iron and manganese in groundwater.'
  }
];

interface ProductCatalogProps {
  onSelectProduct?: (prod: ProductItem) => void;
  onOpenQuoteForProd?: (prodName: string) => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({ onSelectProduct, onOpenQuoteForProd }) => {
  const [activeTab, setActiveTab] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem>(SEED_PRODUCTS[0]);
  const [page, setPage] = useState(1);

  const filteredProducts = activeTab === 'All' 
    ? SEED_PRODUCTS 
    : SEED_PRODUCTS.filter(p => p.category === activeTab);

  return (
    <div className="space-y-8">
      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-brand-borderLight pb-4">
        {['All', 'Coconut Carbon', 'Coal Carbon', 'Powder Carbon', 'Filter Media'].map(cat => (
          <button
            key={cat}
            onClick={() => { setActiveTab(cat); setPage(1); }}
            className={`px-4 py-2 rounded text-xs font-bold uppercase tracking-wider transition-all ${
              activeTab === cat 
                ? 'bg-brand-blue text-white shadow-sm' 
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Editorial Hover & Click Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left List */}
        <div className="lg:col-span-7 bg-white rounded-lg border border-brand-borderLight shadow-sm divide-y divide-slate-100">
          {filteredProducts.map((prod, idx) => (
            <div
              key={prod.id}
              onClick={() => { setSelectedProduct(prod); if(onSelectProduct) onSelectProduct(prod); }}
              onMouseEnter={() => setSelectedProduct(prod)}
              className={`p-5 flex items-center justify-between cursor-pointer transition-all ${
                selectedProduct.id === prod.id ? 'bg-brand-lightBg border-l-4 border-l-brand-blue pl-6' : 'hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-4">
                <span className="text-xs font-extrabold text-brand-blue w-6">0{idx + 1}</span>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm group-hover:text-brand-blue transition-colors">
                    {prod.name}
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">{prod.category} • {prod.form}</p>
                </div>
              </div>
              <span className="text-brand-blue font-bold text-lg">→</span>
            </div>
          ))}
        </div>

        {/* Right Sticky Preview Card */}
        <div className="lg:col-span-5 bg-white rounded-lg border border-brand-borderLight p-6 shadow-md sticky top-24">
          <div className="w-full h-48 bg-slate-900 rounded-md overflow-hidden mb-4 flex items-center justify-center">
            <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover" />
          </div>

          <div className="flex flex-wrap gap-1.5 mb-3">
            {selectedProduct.applications.map(app => (
              <span key={app} className="bg-brand-blue/10 text-brand-blue text-[10px] font-bold px-2 py-0.5 rounded tracking-wider uppercase">
                {app}
              </span>
            ))}
          </div>

          <h3 className="text-lg font-bold text-slate-900 mb-2">{selectedProduct.name}</h3>
          <p className="text-xs text-slate-600 leading-relaxed mb-4">{selectedProduct.description}</p>

          <div className="grid grid-cols-2 gap-3 p-3 bg-brand-lightBg rounded border border-slate-200 mb-6 text-xs">
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Iodine Value</span>
              <span className="font-bold text-slate-800">{selectedProduct.iodineNumber}</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Hardness</span>
              <span className="font-bold text-slate-800">{selectedProduct.hardness}</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Packaging</span>
              <span className="font-bold text-slate-800">{selectedProduct.packaging}</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">MOQ</span>
              <span className="font-bold text-slate-800">{selectedProduct.moq}</span>
            </div>
          </div>

          <button 
            onClick={() => onOpenQuoteForProd && onOpenQuoteForProd(selectedProduct.name)}
            className="w-full bg-brand-blue hover:bg-brand-blueHover text-white py-3 rounded text-xs font-bold uppercase tracking-wider transition-all shadow"
          >
            Request Quotation →
          </button>
        </div>
      </div>

      {/* Pagination Controls */}
      <div className="flex justify-between items-center bg-white p-4 rounded-lg border border-brand-borderLight text-xs text-slate-600">
        <span>Showing <strong>1-6</strong> of <strong>16</strong> products (Page {page} of 3)</span>
        <div className="flex gap-2">
          <button 
            disabled={page === 1} 
            onClick={() => setPage(p => p - 1)}
            className="px-3 py-1.5 rounded border border-slate-300 disabled:opacity-50 hover:bg-slate-100 font-semibold"
          >
            Previous
          </button>
          <button 
            onClick={() => setPage(p => p + 1)}
            className="px-3 py-1.5 rounded bg-brand-blue text-white hover:bg-brand-blueHover font-semibold"
          >
            Next Page →
          </button>
        </div>
      </div>
    </div>
  );
};
