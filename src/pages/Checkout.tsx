import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Minus, Plus, X, ChevronRight, CreditCard, Truck, Shield } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useCart } from '@/hooks/useCart';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';

const Checkout = () => {
  const { items, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [step, setStep] = useState<'cart' | 'shipping' | 'payment'>('cart');
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    country: '',
    postalCode: '',
    phone: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
    nameOnCard: ''
  });

  const shipping = totalPrice > 500 ? 0 : 25;
  const tax = totalPrice * 0.1;
  const grandTotal = totalPrice + shipping + tax;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handlePlaceOrder = () => {
    toast({
      title: "Order Placed Successfully!",
      description: "Thank you for your purchase. You will receive a confirmation email shortly."
    });
    clearCart();
    navigate('/');
  };

  if (items.length === 0 && step === 'cart') {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-24 lg:pt-28 min-h-[60vh] flex items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="font-display text-3xl mb-4">Your Bag is Empty</h1>
            <p className="text-muted-foreground mb-8">Discover our latest collections</p>
            <Link 
              to="/category/new" 
              className="inline-block px-8 py-3 bg-foreground text-background text-xs tracking-[0.2em] uppercase hover:bg-foreground/90 transition-colors"
            >
              Shop Now
            </Link>
          </motion.div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-24 lg:pt-28">
        {/* Progress Steps */}
        <div className="container mx-auto px-4 lg:px-8 py-8">
          <div className="flex items-center justify-center gap-4 mb-8">
            {['cart', 'shipping', 'payment'].map((s, i) => (
              <div key={s} className="flex items-center gap-4">
                <button
                  onClick={() => i < ['cart', 'shipping', 'payment'].indexOf(step) && setStep(s as typeof step)}
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-colors ${
                    step === s || ['cart', 'shipping', 'payment'].indexOf(step) > i
                      ? 'bg-foreground text-background'
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {i + 1}
                </button>
                <span className={`text-xs tracking-wider uppercase hidden sm:block ${
                  step === s ? 'text-foreground' : 'text-muted-foreground'
                }`}>
                  {s === 'cart' ? 'Shopping Bag' : s.charAt(0).toUpperCase() + s.slice(1)}
                </span>
                {i < 2 && <ChevronRight size={16} className="text-muted-foreground" />}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {step === 'cart' && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-6"
                >
                  <h1 className="font-display text-2xl md:text-3xl mb-8">Shopping Bag ({items.length})</h1>
                  
                  {items.map(item => (
                    <div key={`${item.product.id}-${item.size}-${item.color}`} className="flex gap-6 pb-6 border-b border-border">
                      <Link to={`/product/${item.product.id}`} className="w-24 h-32 bg-muted overflow-hidden flex-shrink-0">
                        <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                      </Link>
                      <div className="flex-1">
                        <div className="flex justify-between mb-2">
                          <Link to={`/product/${item.product.id}`} className="font-body text-sm hover:underline">
                            {item.product.name}
                          </Link>
                          <button onClick={() => removeFromCart(item.product.id)} className="hover:text-muted-foreground">
                            <X size={18} />
                          </button>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">
                          {item.size && `Size: ${item.size}`} {item.color && `| Color: ${item.color}`}
                        </p>
                        <p className="text-sm font-medium mb-4">${item.product.price.toLocaleString()}</p>
                        <div className="flex items-center border border-border w-fit">
                          <button 
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="p-2 hover:bg-muted transition-colors"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="px-4 text-sm">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="p-2 hover:bg-muted transition-colors"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}

                  <button 
                    onClick={() => isAuthenticated ? setStep('shipping') : navigate('/auth?redirect=checkout')}
                    className="w-full py-4 bg-foreground text-background text-xs tracking-[0.2em] uppercase hover:bg-foreground/90 transition-colors"
                  >
                    {isAuthenticated ? 'Continue to Shipping' : 'Sign In to Checkout'}
                  </button>
                </motion.div>
              )}

              {step === 'shipping' && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <h2 className="font-display text-2xl mb-8">Shipping Information</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input 
                      name="email" 
                      placeholder="Email *"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="col-span-2 p-4 border border-border bg-transparent text-sm focus:border-foreground outline-none"
                    />
                    <input 
                      name="firstName" 
                      placeholder="First Name *"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="p-4 border border-border bg-transparent text-sm focus:border-foreground outline-none"
                    />
                    <input 
                      name="lastName" 
                      placeholder="Last Name *"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="p-4 border border-border bg-transparent text-sm focus:border-foreground outline-none"
                    />
                    <input 
                      name="address" 
                      placeholder="Address *"
                      value={formData.address}
                      onChange={handleInputChange}
                      className="col-span-2 p-4 border border-border bg-transparent text-sm focus:border-foreground outline-none"
                    />
                    <input 
                      name="city" 
                      placeholder="City *"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="p-4 border border-border bg-transparent text-sm focus:border-foreground outline-none"
                    />
                    <input 
                      name="postalCode" 
                      placeholder="Postal Code *"
                      value={formData.postalCode}
                      onChange={handleInputChange}
                      className="p-4 border border-border bg-transparent text-sm focus:border-foreground outline-none"
                    />
                    <input 
                      name="country" 
                      placeholder="Country *"
                      value={formData.country}
                      onChange={handleInputChange}
                      className="p-4 border border-border bg-transparent text-sm focus:border-foreground outline-none"
                    />
                    <input 
                      name="phone" 
                      placeholder="Phone *"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="p-4 border border-border bg-transparent text-sm focus:border-foreground outline-none"
                    />
                  </div>
                  <div className="flex gap-4 mt-8">
                    <button 
                      onClick={() => setStep('cart')}
                      className="flex-1 py-4 border border-foreground text-xs tracking-[0.2em] uppercase hover:bg-muted transition-colors"
                    >
                      Back
                    </button>
                    <button 
                      onClick={() => setStep('payment')}
                      className="flex-1 py-4 bg-foreground text-background text-xs tracking-[0.2em] uppercase hover:bg-foreground/90 transition-colors"
                    >
                      Continue to Payment
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 'payment' && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <h2 className="font-display text-2xl mb-8">Payment</h2>
                  <div className="grid grid-cols-1 gap-4">
                    <input 
                      name="nameOnCard" 
                      placeholder="Name on Card *"
                      value={formData.nameOnCard}
                      onChange={handleInputChange}
                      className="p-4 border border-border bg-transparent text-sm focus:border-foreground outline-none"
                    />
                    <input 
                      name="cardNumber" 
                      placeholder="Card Number *"
                      value={formData.cardNumber}
                      onChange={handleInputChange}
                      className="p-4 border border-border bg-transparent text-sm focus:border-foreground outline-none"
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <input 
                        name="expiry" 
                        placeholder="MM/YY *"
                        value={formData.expiry}
                        onChange={handleInputChange}
                        className="p-4 border border-border bg-transparent text-sm focus:border-foreground outline-none"
                      />
                      <input 
                        name="cvv" 
                        placeholder="CVV *"
                        value={formData.cvv}
                        onChange={handleInputChange}
                        className="p-4 border border-border bg-transparent text-sm focus:border-foreground outline-none"
                      />
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-6 mt-8 py-6 border-t border-b border-border">
                    <div className="flex items-center gap-2 text-muted-foreground text-xs">
                      <Shield size={16} />
                      Secure Payment
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground text-xs">
                      <CreditCard size={16} />
                      256-bit Encryption
                    </div>
                  </div>

                  <div className="flex gap-4 mt-8">
                    <button 
                      onClick={() => setStep('shipping')}
                      className="flex-1 py-4 border border-foreground text-xs tracking-[0.2em] uppercase hover:bg-muted transition-colors"
                    >
                      Back
                    </button>
                    <button 
                      onClick={handlePlaceOrder}
                      className="flex-1 py-4 bg-foreground text-background text-xs tracking-[0.2em] uppercase hover:bg-foreground/90 transition-colors"
                    >
                      Place Order
                    </button>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-muted p-6 sticky top-32">
                <h3 className="font-display text-xl mb-6">Order Summary</h3>
                
                <div className="space-y-4 mb-6 max-h-48 overflow-auto">
                  {items.map(item => (
                    <div key={item.product.id} className="flex justify-between text-sm">
                      <span>{item.product.name} x{item.quantity}</span>
                      <span>${(item.product.price * item.quantity).toLocaleString()}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border pt-4 space-y-3">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal</span>
                    <span>${totalPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? 'Complimentary' : `$${shipping}`}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Estimated Tax</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-semibold pt-3 border-t border-border">
                    <span>Total</span>
                    <span>${grandTotal.toFixed(2)}</span>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-border space-y-3">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <Truck size={16} />
                    Complimentary shipping on orders over $500
                  </div>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <Shield size={16} />
                    Secure checkout
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Checkout;
