import { X } from 'lucide-react';
import { useState } from 'react';
import { OrderForm, CartItem } from '../types';
import { wilayas } from '../data/products';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onSubmit: (form: OrderForm) => void;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  items,
  onSubmit,
}: CheckoutModalProps) {
  const [form, setForm] = useState<OrderForm>({
    fullName: '',
    phone: '',
    wilaya: '',
    commune: '',
    paymentType: 'cash',
  });

  if (!isOpen) return null;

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn overflow-y-auto">
      <div className="relative w-full max-w-2xl my-8 bg-gradient-to-br from-gray-900 to-black rounded-3xl border border-gray-800 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-3 bg-gray-800/80 hover:bg-red-500/80 rounded-full transition-all duration-300 transform hover:scale-110 hover:rotate-90 backdrop-blur-sm"
        >
          <X className="w-6 h-6 text-white" />
        </button>

        <div className="p-8 md:p-12">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold text-white mb-2">Checkout</h2>
            <p className="text-gray-400">Complete your order</p>
          </div>

          <div className="mb-8 p-6 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-2xl border border-cyan-500/30">
            <div className="flex items-center justify-between">
              <span className="text-lg text-gray-300">Total Amount</span>
              <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                {formatPrice(total)}
              </span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">
                Full Name
              </label>
              <input
                type="text"
                required
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all"
                placeholder="Enter your phone number"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">
                Wilaya
              </label>
              <select
                required
                value={form.wilaya}
                onChange={(e) => setForm({ ...form, wilaya: e.target.value })}
                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all"
              >
                <option value="">Select your wilaya</option>
                {wilayas.map((wilaya) => (
                  <option key={wilaya.value} value={wilaya.value}>
                    {wilaya.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">
                Commune
              </label>
              <input
                type="text"
                required
                value={form.commune}
                onChange={(e) => setForm({ ...form, commune: e.target.value })}
                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all"
                placeholder="Enter your commune"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-3">
                Payment Method
              </label>
              <div className="space-y-3">
                <label className="flex items-center p-4 bg-gray-800/50 border border-gray-700 rounded-xl cursor-pointer hover:border-cyan-500/50 transition-all">
                  <input
                    type="radio"
                    name="paymentType"
                    value="cash"
                    checked={form.paymentType === 'cash'}
                    onChange={(e) =>
                      setForm({ ...form, paymentType: e.target.value as 'cash' | 'online' })
                    }
                    className="w-5 h-5 text-cyan-500 focus:ring-cyan-500 focus:ring-offset-gray-900"
                  />
                  <span className="ml-3 text-white font-medium">
                    Cash on Delivery
                  </span>
                </label>

                <label className="flex items-center p-4 bg-gray-800/50 border border-gray-700 rounded-xl cursor-pointer hover:border-cyan-500/50 transition-all">
                  <input
                    type="radio"
                    name="paymentType"
                    value="online"
                    checked={form.paymentType === 'online'}
                    onChange={(e) =>
                      setForm({ ...form, paymentType: e.target.value as 'cash' | 'online' })
                    }
                    className="w-5 h-5 text-cyan-500 focus:ring-cyan-500 focus:ring-offset-gray-900"
                  />
                  <span className="ml-3 text-white font-medium">Online Payment</span>
                </label>

                {form.paymentType === 'online' && (
                  <div className="ml-8 space-y-2 animate-fadeIn">
                    <label className="flex items-center p-3 bg-gray-900/50 border border-gray-700 rounded-lg cursor-pointer hover:border-cyan-500/50 transition-all">
                      <input
                        type="radio"
                        name="onlinePaymentMethod"
                        value="baridimob"
                        checked={form.onlinePaymentMethod === 'baridimob'}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            onlinePaymentMethod: e.target.value as
                              | 'baridimob'
                              | 'visa'
                              | 'redot-pay',
                          })
                        }
                        className="w-4 h-4 text-cyan-500"
                      />
                      <span className="ml-3 text-gray-300">BaridiMob</span>
                    </label>

                    <label className="flex items-center p-3 bg-gray-900/50 border border-gray-700 rounded-lg cursor-pointer hover:border-cyan-500/50 transition-all">
                      <input
                        type="radio"
                        name="onlinePaymentMethod"
                        value="visa"
                        checked={form.onlinePaymentMethod === 'visa'}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            onlinePaymentMethod: e.target.value as
                              | 'baridimob'
                              | 'visa'
                              | 'redot-pay',
                          })
                        }
                        className="w-4 h-4 text-cyan-500"
                      />
                      <span className="ml-3 text-gray-300">Visa</span>
                    </label>

                    <label className="flex items-center p-3 bg-gray-900/50 border border-gray-700 rounded-lg cursor-pointer hover:border-cyan-500/50 transition-all">
                      <input
                        type="radio"
                        name="onlinePaymentMethod"
                        value="redot-pay"
                        checked={form.onlinePaymentMethod === 'redot-pay'}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            onlinePaymentMethod: e.target.value as
                              | 'baridimob'
                              | 'visa'
                              | 'redot-pay',
                          })
                        }
                        className="w-4 h-4 text-cyan-500"
                      />
                      <span className="ml-3 text-gray-300">Redot-Pay</span>
                    </label>
                  </div>
                )}
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-bold text-lg rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-cyan-500/50 mt-8"
            >
              Confirm Order
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
