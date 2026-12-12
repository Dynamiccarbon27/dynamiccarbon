'use client';

import React from 'react';
import { ProductItem } from './ProductCatalog';

interface ProductDetailModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onOpenQuote: (name: string) => void;
  onAskAi: (prompt: string) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({ product, onClose, onOpenQuote, onAskAi }) => {
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 bg-brand-navy/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white border border-brand-borderLight rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 relative shadow-2xl">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 text-xl font-bold"
        >
          ✕
        </button>

        <span className="text-[10px] font-bold uppercase tracking-widest text-brand-blue bg-brand-blue/10 px-2.5 py-1 rounded">
          TECHNICAL SPECIFICATIONS
        </span>

        <h2 className="text-2xl font-black text-brand-navy mt-2 mb-3">{product.name}</h2>
        <p className="text-sm text-slate-600 mb-6 leading-relaxed">{product.description}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="bg-brand-lightBg border border-slate-200 p-4 rounded-lg">
            <h4 className="text-xs font-bold uppercase text-brand-blue tracking-wider mb-2">Technical Parameters</h4>
            <div className="space-y-1.5 text-xs text-slate-700">
              <p><strong>Form:</strong> {product.form}</p>
              <p><strong>Mesh Size:</strong> {product.meshSize}</p>
              <p><strong>Iodine Value:</strong> {product.iodineNumber}</p>
              <p><strong>Hardness:</strong> {product.hardness}</p>
              <p><strong>Bulk Density:</strong> {product.bulkDensity}</p>
            </div>
          </div>

          <div className="bg-brand-lightBg border border-slate-200 p-4 rounded-lg">
            <h4 className="text-xs font-bold uppercase text-brand-blue tracking-wider mb-2">Commercial &amp; Packaging</h4>
            <div className="space-y-1.5 text-xs text-slate-700">
              <p><strong>Packaging:</strong> {product.packaging}</p>
              <p><strong>MOQ:</strong> {product.moq}</p>
              <p><strong>Quality Standard:</strong> ASTM Tested per Batch</p>
              <p><strong>Dispatch:</strong> Pan India &amp; Global Ports</p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button 
            onClick={() => { onClose(); onOpenQuote(product.name); }}
            className="flex-1 bg-brand-blue hover:bg-brand-blueHover text-white py-3 rounded text-xs font-bold uppercase tracking-wider transition-all shadow"
          >
            Request Quotation →
          </button>
          <button 
            onClick={() => { onClose(); onAskAi(`Provide technical recommendations for ${product.name}`); }}
            className="border border-brand-blue text-brand-blue hover:bg-brand-blue/5 py-3 px-5 rounded text-xs font-bold uppercase tracking-wider transition-all"
          >
            ✦ Ask AI About Product
          </button>
        </div>
      </div>
    </div>
  );
};
