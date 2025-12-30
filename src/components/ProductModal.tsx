import { X, ShoppingCart, Check } from 'lucide-react';
import { Product, ProductVariant } from '../types';
import { useState } from 'react';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, variant?: ProductVariant) => void;
}

export default function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
  const [addedToCart, setAddedToCart] = useState(false);

  if (!product) return null;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ar-DZ', {
      style: 'currency',
      currency: 'DZD',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleAddToCart = () => {
    onAddToCart(product, selectedVariant || undefined);
    setAddedToCart(true);
    setTimeout(() => {
      setAddedToCart(false);
    }, 2000);
  };

  const hasVariants = product.variants && product.variants.length > 0;
  const displayPrice = selectedVariant ? selectedVariant.price : product.price;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-6xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-gray-900 to-black rounded-3xl border border-gray-800 shadow-2xl">
        <button
          onClick={onClose}
          className="sticky top-4 right-4 float-right z-10 p-3 bg-gray-800/80 hover:bg-red-500/80 rounded-full transition-all duration-300 transform hover:scale-110 hover:rotate-90 backdrop-blur-sm"
        >
          <X className="w-6 h-6 text-white" />
        </button>

        <div className="p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="relative">
              <div className="sticky top-8">
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900 shadow-2xl">
                  <img
                    src={selectedVariant?.image || product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                </div>
                <div className="mt-6 flex justify-center">
                  <span className="inline-block px-4 py-2 text-sm font-semibold text-cyan-400 bg-cyan-500/10 rounded-full border border-cyan-500/30">
                    {product.category}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                {product.name}
              </h2>

              <div className="mb-8">
                <span className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                  {formatPrice(displayPrice)}
                </span>
              </div>

              {hasVariants ? (
                <div className="space-y-6 flex-1">
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-4">
                      Choose Your Variant
                    </h3>
                    <div className="grid gap-4">
                      {product.variants?.map((variant) => (
                        <button
                          key={variant.id}
                          onClick={() => setSelectedVariant(variant)}
                          className={`group relative p-6 rounded-2xl border-2 transition-all duration-300 ${
                            selectedVariant?.id === variant.id
                              ? 'border-cyan-500 bg-cyan-500/10'
                              : 'border-gray-800 hover:border-gray-700 bg-gray-900/50'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900">
                                <img
                                  src={variant.image}
                                  alt={variant.color}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="text-left">
                                <p className="font-semibold text-white mb-1">
                                  {variant.color}
                                </p>
                                <p className="text-sm text-gray-400">
                                  {variant.storage}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-4">
                              <span className="text-lg font-bold text-cyan-400">
                                {formatPrice(variant.price)}
                              </span>
                              {selectedVariant?.id === variant.id && (
                                <div className="w-8 h-8 rounded-full bg-cyan-500 flex items-center justify-center">
                                  <Check className="w-5 h-5 text-white" />
                                </div>
                              )}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex-1">
                  <p className="text-gray-400 text-lg leading-relaxed">
                    Premium device with cutting-edge technology and exceptional performance.
                  </p>
                </div>
              )}

              <div className="mt-8 pt-8 border-t border-gray-800">
                <button
                  onClick={handleAddToCart}
                  disabled={hasVariants && !selectedVariant}
                  className={`w-full py-5 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center justify-center gap-3 ${
                    hasVariants && !selectedVariant
                      ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
                      : addedToCart
                      ? 'bg-green-500 hover:bg-green-600 text-white shadow-green-500/50'
                      : 'bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white shadow-cyan-500/50'
                  }`}
                >
                  {addedToCart ? (
                    <>
                      <Check className="w-6 h-6" />
                      <span>Added to Cart!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="w-6 h-6" />
                      <span>
                        {hasVariants && !selectedVariant
                          ? 'Select a Variant'
                          : 'Add to Cart'}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
