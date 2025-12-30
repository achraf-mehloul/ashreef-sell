import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { CartItem } from '../types';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (index: number, quantity: number) => void;
  onRemoveItem: (index: number) => void;
  onCheckout: () => void;
}

export default function Cart({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}: CartProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ar-DZ', {
      style: 'currency',
      currency: 'DZD',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const total = items.reduce((sum, item) => {
    const price = item.variant ? item.variant.price : item.product.price;
    return sum + price * item.quantity;
  }, 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-end">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative w-full md:w-[480px] h-[80vh] md:h-full md:max-h-[90vh] bg-gradient-to-br from-gray-900 to-black md:rounded-l-3xl rounded-t-3xl border-l border-t border-gray-800 shadow-2xl flex flex-col animate-slideInRight">
        <div className="p-6 border-b border-gray-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl">
              <ShoppingBag className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">Your Cart</h2>
              <p className="text-sm text-gray-400">{items.length} items</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-3 bg-gray-800/80 hover:bg-red-500/80 rounded-full transition-all duration-300 transform hover:scale-110 hover:rotate-90"
          >
            <X className="w-6 h-6 text-white" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="w-32 h-32 mb-6 bg-gradient-to-br from-gray-800 to-gray-900 rounded-full flex items-center justify-center">
                <ShoppingBag className="w-16 h-16 text-gray-600" />
              </div>
              <p className="text-xl font-semibold text-gray-400 mb-2">
                Your cart is empty
              </p>
              <p className="text-sm text-gray-500">
                Add some products to get started!
              </p>
            </div>
          ) : (
            items.map((item, index) => {
              const price = item.variant ? item.variant.price : item.product.price;
              const displayImage = item.variant?.image || item.product.image;

              return (
                <div
                  key={`${item.product.id}-${item.variant?.id || 'default'}-${index}`}
                  className="group relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-2xl p-4 border border-gray-800 hover:border-cyan-500/30 transition-all duration-300"
                >
                  <div className="flex gap-4">
                    <div className="relative w-24 h-24 rounded-xl overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900 flex-shrink-0">
                      <img
                        src={displayImage}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-white mb-1 truncate">
                        {item.product.name}
                      </h3>
                      {item.variant && (
                        <p className="text-sm text-gray-400 mb-2">
                          {item.variant.color} - {item.variant.storage}
                        </p>
                      )}
                      <p className="text-lg font-bold text-cyan-400">
                        {formatPrice(price)}
                      </p>

                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center gap-2 bg-gray-900 rounded-lg p-1">
                          <button
                            onClick={() =>
                              onUpdateQuantity(index, Math.max(1, item.quantity - 1))
                            }
                            className="p-1.5 hover:bg-gray-800 rounded transition-colors"
                          >
                            <Minus className="w-4 h-4 text-gray-400" />
                          </button>
                          <span className="w-8 text-center font-semibold text-white">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(index, item.quantity + 1)}
                            className="p-1.5 hover:bg-gray-800 rounded transition-colors"
                          >
                            <Plus className="w-4 h-4 text-gray-400" />
                          </button>
                        </div>

                        <button
                          onClick={() => onRemoveItem(index)}
                          className="p-2 hover:bg-red-500/20 rounded-lg transition-all duration-300 group/delete"
                        >
                          <Trash2 className="w-5 h-5 text-gray-400 group-hover/delete:text-red-500 transition-colors" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-gray-800 space-y-4">
            <div className="flex items-center justify-between text-lg">
              <span className="text-gray-400">Subtotal</span>
              <span className="font-semibold text-white">{formatPrice(total)}</span>
            </div>
            <div className="flex items-center justify-between text-2xl font-bold">
              <span className="text-white">Total</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                {formatPrice(total)}
              </span>
            </div>
            <button
              onClick={onCheckout}
              className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-bold rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-cyan-500/50"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
