import React from 'react';
import { Link } from 'react-router-dom';
import { formatPriceRange } from '../../utils/formatters';

export default function ProductCard({ product }) {
  const primaryImage = product.primary_image?.image_path || (product.images && product.images[0]?.image_path);

  return (
    <div className="bg-white rounded-2xl border border-stone-200/80 overflow-hidden shadow-xs hover:shadow-md transition-all duration-200 flex flex-col">
      {/* Photo / Sage placeholder matching UI mockup */}
      <Link to={`/produk/${product.slug}`} className="block relative aspect-4/3 bg-[#D9E8CE] overflow-hidden group">
        {primaryImage ? (
          <img
            src={primaryImage}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
        ) : null}
        <div 
          className={`w-full h-full ${primaryImage ? 'hidden' : 'flex'} items-center justify-center text-emerald-900/60 font-medium text-sm p-4 text-center bg-[#D9E8CE]`}
        >
          [FOTO {product.name.toUpperCase()}]
        </div>
      </Link>

      {/* Details */}
      <div className="p-5 flex flex-col flex-1 justify-between">
        <div>
          <h3 className="font-serif text-lg md:text-xl font-bold text-stone-900 hover:text-[#1B4D3E] transition-colors">
            <Link to={`/produk/${product.slug}`}>{product.name}</Link>
          </h3>
          <p className="text-sm font-semibold text-stone-700 mt-1">
            {formatPriceRange(product.price_min, product.price_max)}
          </p>
          <div className="mt-2.5">
            <span className="inline-block bg-[#E8F0E4] text-[#1B4D3E] text-xs font-semibold px-2.5 py-1 rounded-md">
              Stok {product.stock.toLocaleString('id-ID')}
            </span>
          </div>
        </div>

        {/* Action Button */}
        <div className="mt-5">
          <Link
            to={`/produk/${product.slug}`}
            className="w-full text-center bg-[#1B4D3E] hover:bg-[#143B2F] active:scale-98 text-white py-2.5 px-4 rounded-full text-sm font-semibold transition-all shadow-xs min-h-[44px] flex items-center justify-center cursor-pointer"
          >
            Lihat Detail
          </Link>
        </div>
      </div>
    </div>
  );
}
