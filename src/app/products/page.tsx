import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';

interface ProductPageProps {
  searchParams: {
    page?: string;
    limit?: string;
    search?: string;
    category?: string;
  };
}

export default async function ProductsCatalogPage({ searchParams }: ProductPageProps) {
  const page = parseInt(searchParams.page || '1', 10);
  const limit = parseInt(searchParams.limit || '12', 10);
  const search = searchParams.search || '';
  const category = searchParams.category || '';

  // Simulate server side data fetching from /api/products or database
  const totalItems = 16;
  const totalPages = Math.ceil(totalItems / limit);

  const mockItems = Array.from({ length: limit }, (_, i) => {
    const itemNum = (page - 1) * limit + i + 1;
    return {
      id: `prod-${itemNum}`,
      name: itemNum % 2 === 1 
        ? `Coconut Shell Activated Carbon Grade ${itemNum} (GAC)`
        : `Bituminous Coal Carbon Grade ${itemNum} (Pellets)`,
      category: itemNum % 3 === 0 ? 'Coconut Carbon' : itemNum % 3 === 1 ? 'Coal Carbon' : 'Filter Media',
      iodine: `${600 + itemNum * 30} mg/g`,
      form: itemNum % 2 === 1 ? 'Granular (GAC)' : '4mm Pellets',
      mesh: itemNum % 2 === 1 ? '8x30 Mesh' : '12x40 Mesh',
      hardness: '> 98%',
      image: '/assets/card-granular.png',
      desc: 'ASTM-certified high performance activated carbon engineered for high-purity water purification and gas treatment.'
    };
  }).filter(item => item.id.replace('prod-', '') <= totalItems.toString());

  return (
    <div className="min-h-screen bg-brand-lightBg text-brand-navy flex flex-col font-sans">
      <Navbar />

      <main className="max-w-7xl mx-auto w-full px-6 py-12 flex-1 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-brand-borderLight pb-6">
          <div>
            <span className="text-xs font-bold text-brand-blue uppercase tracking-widest">SERVER-SIDE PAGINATED CATALOG</span>
            <h1 className="text-3xl font-black text-brand-navy uppercase mt-1">PRODUCT CATALOG</h1>
          </div>
          <p className="text-xs text-slate-500 max-w-md">
            Browse our complete inventory of activated carbon grades, filter sand, pebbles, anthracite, and manganese media.
          </p>
        </div>

        {/* Server Pagination Metadata Strip */}
        <div className="bg-white p-4 rounded-lg border border-brand-borderLight flex flex-wrap justify-between items-center text-xs text-slate-600 shadow-sm">
          <div>
            URL Route: <code className="bg-slate-100 text-brand-blue font-bold px-2 py-0.5 rounded">/products?page={page}&amp;limit={limit}</code>
          </div>
          <div>
            Showing items <strong>{(page - 1) * limit + 1} - {Math.min(page * limit, totalItems)}</strong> of <strong>{totalItems}</strong> total products
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockItems.map(item => (
            <div key={item.id} className="bg-white rounded-xl border border-brand-borderLight p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
              <div>
                <div className="w-full h-40 bg-slate-900 rounded-lg overflow-hidden mb-4 flex items-center justify-center">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>

                <div className="flex justify-between items-center mb-2">
                  <span className="bg-brand-blue/10 text-brand-blue text-[10px] font-bold px-2 py-0.5 rounded tracking-wider uppercase">
                    {item.category}
                  </span>
                  <span className="text-[10px] text-slate-400 font-bold uppercase">{item.form}</span>
                </div>

                <h3 className="font-extrabold text-slate-900 text-base mb-2">{item.name}</h3>
                <p className="text-xs text-slate-500 leading-relaxed mb-4">{item.desc}</p>

                <div className="grid grid-cols-2 gap-2 bg-brand-lightBg p-3 rounded border border-slate-200 text-xs mb-6">
                  <div>
                    <span className="text-[10px] font-bold uppercase text-slate-400 block">Iodine</span>
                    <span className="font-bold text-slate-800">{item.iodine}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase text-slate-400 block">Hardness</span>
                    <span className="font-bold text-slate-800">{item.hardness}</span>
                  </div>
                </div>
              </div>

              <Link
                href="/#quote-section"
                className="w-full bg-brand-blue hover:bg-brand-blueHover text-white py-2.5 rounded text-center text-xs font-bold uppercase tracking-wider transition-all block shadow-sm"
              >
                Request Quotation →
              </Link>
            </div>
          ))}
        </div>

        {/* Server Pagination Links */}
        <div className="flex justify-between items-center bg-white p-4 rounded-lg border border-brand-borderLight text-xs">
          <Link
            href={`/products?page=${Math.max(1, page - 1)}&limit=${limit}`}
            className={`px-4 py-2 rounded border border-slate-300 font-bold uppercase tracking-wider ${
              page === 1 ? 'pointer-events-none opacity-50' : 'hover:bg-slate-100 text-slate-700'
            }`}
          >
            ← Previous Page
          </Link>

          <div className="flex gap-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
              <Link
                key={p}
                href={`/products?page=${p}&limit=${limit}`}
                className={`w-8 h-8 rounded flex items-center justify-center font-bold text-xs ${
                  p === page ? 'bg-brand-blue text-white shadow' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {p}
              </Link>
            ))}
          </div>

          <Link
            href={`/products?page=${Math.min(totalPages, page + 1)}&limit=${limit}`}
            className={`px-4 py-2 rounded bg-brand-blue text-white font-bold uppercase tracking-wider hover:bg-brand-blueHover ${
              page === totalPages ? 'pointer-events-none opacity-50' : ''
            }`}
          >
            Next Page →
          </Link>
        </div>
      </main>
    </div>
  );
}
