import { CheckCircle, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';

interface OrderConfirmationProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function OrderConfirmation({ isOpen, onClose }: OrderConfirmationProps) {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number }>>([]);

  useEffect(() => {
    if (isOpen) {
      const newParticles = Array.from({ length: 30 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
      }));
      setParticles(newParticles);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute animate-float"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              animationDelay: `${particle.id * 0.1}s`,
            }}
          >
            <Sparkles
              className="text-cyan-400 opacity-60"
              style={{
                width: `${Math.random() * 20 + 10}px`,
                height: `${Math.random() * 20 + 10}px`,
              }}
            />
          </div>
        ))}

        <div className="relative bg-gradient-to-br from-gray-900 via-gray-900 to-black rounded-3xl p-12 border border-cyan-500/30 shadow-2xl shadow-cyan-500/20 animate-scaleIn">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-blue-500/5 rounded-3xl" />

          <div className="relative text-center space-y-6">
            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full blur-2xl opacity-50 animate-pulse" />
                <div className="relative w-32 h-32 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full flex items-center justify-center animate-bounce">
                  <CheckCircle className="w-20 h-20 text-white" strokeWidth={3} />
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-400 animate-gradient">
                Order Confirmed!
              </h2>
              <div className="w-32 h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent mx-auto rounded-full" />
            </div>

            <div className="space-y-4 py-6">
              <p className="text-xl text-gray-300 leading-relaxed">
                Thank you for your order!
              </p>
              <p className="text-lg text-gray-400 leading-relaxed">
                Your order has been successfully placed and is being processed.
              </p>
              <div className="p-6 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-2xl border border-cyan-500/20 backdrop-blur-sm">
                <p className="text-gray-300">
                  We'll contact you shortly to confirm the delivery details.
                </p>
              </div>
            </div>

            <div className="pt-6">
              <button
                onClick={onClose}
                className="px-12 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-bold text-lg rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-cyan-500/50"
              >
                Continue Shopping
              </button>
            </div>

            <div className="pt-4">
              <p className="text-sm text-gray-500">
                Order confirmation sent to your phone
              </p>
            </div>
          </div>

          <div className="absolute -top-1 -right-1 w-20 h-20 bg-gradient-to-br from-cyan-500/30 to-blue-500/30 rounded-full blur-2xl animate-pulse" />
          <div className="absolute -bottom-1 -left-1 w-24 h-24 bg-gradient-to-br from-blue-500/30 to-cyan-500/30 rounded-full blur-2xl animate-pulse delay-300" />
        </div>
      </div>
    </div>
  );
}
