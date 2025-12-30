import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Product } from '../types';
import ProductCard from './ProductCard';

interface CategorySectionProps {
  category: string;
  products: Product[];
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export default function CategorySection({
  category,
  products,
  onProductClick,
  onAddToCart,
}: CategorySectionProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const displayedProducts = isExpanded ? products : products.slice(0, 5);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
            {category}
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full mt-3" />
        </div>
        {products.length > 5 && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-gray-800 to-gray-900 hover:from-cyan-500/20 hover:to-blue-500/20 border border-gray-700 hover:border-cyan-500/50 rounded-xl transition-all duration-300 group"
          >
            <span className="text-white font-medium">
              {isExpanded ? 'Show Less' : 'View All'}
            </span>
            {isExpanded ? (
              <ChevronUp className="w-5 h-5 text-cyan-400 group-hover:translate-y-1 transition-transform" />
            ) : (
              <ChevronDown className="w-5 h-5 text-cyan-400 group-hover:translate-y-1 transition-transform" />
            )}
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
        {displayedProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
            onClick={onProductClick}
          />
        ))}
      </div>

      {!isExpanded && products.length > 5 && (
        <div className="flex justify-center pt-4">
          <button
            onClick={() => setIsExpanded(true)}
            className="group px-8 py-4 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 hover:from-cyan-500/20 hover:to-blue-500/20 border border-cyan-500/30 hover:border-cyan-500/50 rounded-2xl transition-all duration-300 flex items-center gap-3"
          >
            <span className="text-cyan-400 font-semibold">
              View {products.length - 5} More Products
            </span>
            <ChevronDown className="w-5 h-5 text-cyan-400 group-hover:translate-y-1 transition-transform" />
          </button>
        </div>
      )}
    </div>
  );
}
