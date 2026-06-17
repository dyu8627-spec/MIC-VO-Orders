import React from 'react';
import { Search } from 'lucide-react';

interface ProductCardProps {
  image?: string;
  title: string;
  price: string;
  moq: string;
}

export function ProductCard({ image, title, price, moq }: ProductCardProps) {
  return (
    <div className="w-full bg-white group cursor-pointer">
      <div className="aspect-square w-full border border-gray-100 p-2 flex items-center justify-center mb-2 group-hover:border-blue-500 transition-colors">
        {image ? (
          <img src={image} alt={title} className="max-w-full max-h-full object-contain" />
        ) : (
          <div className="w-16 h-16 bg-gray-200" />
        )}
      </div>
      <h3 className="text-[13px] text-gray-600 leading-snug line-clamp-2 h-10 mb-1 group-hover:text-blue-600">
        {title}
      </h3>
      <div className="font-bold text-[15px] mb-0.5">{price}</div>
      <div className="text-[12px] text-gray-400">{moq} (MOQ)</div>
    </div>
  );
}

export function FindProductsCard() {
  return (
    <div className="w-full flex-1 min-h-[200px] border border-dashed border-gray-300 rounded flex flex-col items-center justify-center cursor-pointer hover:border-blue-400 group">
      <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-3 group-hover:bg-blue-50 transition-colors">
        <Search className="w-8 h-8 text-gray-500 group-hover:text-blue-500" />
      </div>
      <span className="text-[13px] font-bold text-gray-400 group-hover:text-blue-500">Find Products</span>
    </div>
  );
}
