import { useState, useRef } from 'react';
import { ShoppingCart } from 'lucide-react';
import Hero from './components/Hero';
import CategorySection from './components/CategorySection';
import ProductModal from './components/ProductModal';
import Cart from './components/Cart';
import CheckoutModal from './components/CheckoutModal';
import OrderConfirmation from './components/OrderConfirmation';
import Footer from './components/Footer';
import { Product, ProductVariant, CartItem, OrderForm } from './types';
import { products, categories } from './data/products';

function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isOrderConfirmed, setIsOrderConfirmed] = useState(false);
  const productsRef = useRef<HTMLDivElement>(null);

  const scrollToProducts = () => {
    productsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAddToCart = (product: Product, variant?: ProductVariant) => {
    const existingItemIndex = cartItems.findIndex(
      (item) =>
        item.product.id === product.id &&
        item.variant?.id === variant?.id
    );

    if (existingItemIndex >= 0) {
      const newItems = [...cartItems];
      newItems[existingItemIndex].quantity += 1;
      setCartItems(newItems);
    } else {
      setCartItems([...cartItems, { product, variant, quantity: 1 }]);
    }
  };

  const handleUpdateQuantity = (index: number, quantity: number) => {
    const newItems = [...cartItems];
    newItems[index].quantity = quantity;
    setCartItems(newItems);
  };

  const handleRemoveItem = (index: number) => {
    setCartItems(cartItems.filter((_, i) => i !== index));
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleOrderSubmit = (form: OrderForm) => {
    console.log('Order submitted:', form, cartItems);
    setIsCheckoutOpen(false);
    setIsOrderConfirmed(true);
    setCartItems([]);
  };

  const handleOrderConfirmationClose = () => {
    setIsOrderConfirmed(false);
    scrollToProducts();
  };

  return (
    <div className="min-h-screen bg-black">
      <Hero onExplore={scrollToProducts} />

      <div className="fixed top-8 right-8 z-40">
        <button
          onClick={() => setIsCartOpen(true)}
          className="relative p-4 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 rounded-full shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300 transform hover:scale-110 group"
        >
          <ShoppingCart className="w-6 h-6 text-white" />
          {cartItems.length > 0 && (
            <span className="absolute -top-2 -right-2 w-7 h-7 bg-red-500 text-white text-sm font-bold rounded-full flex items-center justify-center animate-bounce shadow-lg">
              {cartItems.reduce((sum, item) => sum + item.quantity, 0)}
            </span>
          )}
        </button>
      </div>

      <div ref={productsRef} className="relative py-24 px-6">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto space-y-24">
          {categories.map((category) => {
            const categoryProducts = products.filter(
              (p) => p.category === category
            );
            return (
              <CategorySection
                key={category}
                category={category}
                products={categoryProducts}
                onProductClick={setSelectedProduct}
                onAddToCart={handleAddToCart}
              />
            );
          })}
        </div>
      </div>

      <Footer />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cartItems}
        onSubmit={handleOrderSubmit}
      />

      <OrderConfirmation
        isOpen={isOrderConfirmed}
        onClose={handleOrderConfirmationClose}
      />
    </div>
  );
}

export default App;
