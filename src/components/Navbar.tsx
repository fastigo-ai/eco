import { useState, useEffect } from 'react';
import { Search, Heart, ShoppingBag, Menu, X, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useCart } from '@/hooks/useCart';
import { useAuth } from '@/hooks/useAuth';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const { totalItems } = useCart();
  const { isAuthenticated, logout } = useAuth();

  // Logo appears in navbar after scrolling past hero
  const logoOpacity = useTransform(scrollY, [200, 400], [0, 1]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const categories = [
    { name: 'New In', href: '/category/new' },
    { name: 'Handbags', href: '/category/handbags' },
    { name: 'Ready to Wear', href: '/category/ready-to-wear' },
    { name: 'Shoes', href: '/category/shoes' },
    { name: 'Accessories', href: '/category/accessories' },
    { name: 'Beauty', href: '/category/beauty' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-background/95 backdrop-blur-md shadow-sm' 
          : 'bg-transparent'
      }`}
    >
      {/* Top announcement bar - only visible when scrolled */}
      <motion.div 
        initial={{ height: 0, opacity: 0 }}
        animate={{ 
          height: isScrolled ? 'auto' : 0, 
          opacity: isScrolled ? 1 : 0 
        }}
        className="bg-primary text-primary-foreground text-center py-2 text-xs tracking-[0.2em] uppercase font-body overflow-hidden"
      >
        Complimentary Shipping on All Orders
      </motion.div>

      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Left: Contact + Mobile menu */}
          <div className="flex items-center gap-4">
            <button
              className="lg:hidden p-2 hover:opacity-70 transition-opacity"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <Link to="/contact" className="hidden lg:flex items-center gap-2 text-xs tracking-[0.1em] uppercase font-body hover:opacity-70 transition-opacity">
              <span>+</span> Contact Us
            </Link>
          </div>

          {/* Center Logo - appears on scroll */}
          <motion.div 
            style={{ opacity: logoOpacity }}
            className="absolute left-1/2 -translate-x-1/2"
          >
            <Link to="/" className="block">
              <h1 className="font-display text-xl lg:text-2xl font-semibold tracking-[0.15em] uppercase">
                LUXURIA
              </h1>
            </Link>
          </motion.div>

          {/* Right: Icons */}
          <div className="flex items-center space-x-4 lg:space-x-6">
            <button className="p-2 hover:opacity-70 transition-opacity">
              <Search size={20} strokeWidth={1.5} />
            </button>
            
            {isAuthenticated ? (
              <div className="relative group">
                <button className="p-2 hover:opacity-70 transition-opacity">
                  <User size={20} strokeWidth={1.5} />
                </button>
                <div className="absolute right-0 top-full mt-2 w-48 bg-background border border-border shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <Link to="/account" className="block px-4 py-3 text-xs tracking-wider uppercase hover:bg-muted transition-colors">
                    My Account
                  </Link>
                  <button 
                    onClick={logout}
                    className="w-full text-left px-4 py-3 text-xs tracking-wider uppercase hover:bg-muted transition-colors"
                  >
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <Link to="/auth" className="p-2 hover:opacity-70 transition-opacity hidden sm:block">
                <User size={20} strokeWidth={1.5} />
              </Link>
            )}
            
            <button className="p-2 hover:opacity-70 transition-opacity hidden sm:block">
              <Heart size={20} strokeWidth={1.5} />
            </button>
            
            <Link to="/checkout" className="p-2 hover:opacity-70 transition-opacity relative">
              <ShoppingBag size={20} strokeWidth={1.5} />
              {totalItems > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-[10px] flex items-center justify-center"
                >
                  {totalItems}
                </motion.span>
              )}
            </Link>

            {/* Menu button */}
            <button
              className="hidden lg:flex items-center gap-2 p-2 hover:opacity-70 transition-opacity"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <Menu size={20} strokeWidth={1.5} />
              <span className="text-xs tracking-[0.1em] uppercase font-body">Menu</span>
            </button>
          </div>
        </div>
      </div>

      {/* Full-screen menu overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isMobileMenuOpen ? 1 : 0 }}
        className={`fixed inset-0 bg-background z-40 ${isMobileMenuOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
        style={{ top: isScrolled ? '84px' : '56px' }}
      >
        <motion.div 
          initial={{ y: 20 }}
          animate={{ y: isMobileMenuOpen ? 0 : 20 }}
          className="container mx-auto px-8 py-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              {categories.map((cat, index) => (
                <motion.div
                  key={cat.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ 
                    opacity: isMobileMenuOpen ? 1 : 0, 
                    x: isMobileMenuOpen ? 0 : -20 
                  }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    to={cat.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block font-display text-3xl md:text-4xl hover:text-muted-foreground transition-colors"
                  >
                    {cat.name}
                  </Link>
                </motion.div>
              ))}
            </div>
            <div className="space-y-4 text-sm tracking-wider uppercase">
              <Link to="/auth" className="block hover:text-muted-foreground transition-colors" onClick={() => setIsMobileMenuOpen(false)}>
                {isAuthenticated ? 'My Account' : 'Sign In'}
              </Link>
              <Link to="/checkout" className="block hover:text-muted-foreground transition-colors" onClick={() => setIsMobileMenuOpen(false)}>
                Shopping Bag ({totalItems})
              </Link>
              <a href="#" className="block hover:text-muted-foreground transition-colors">Wishlist</a>
              <a href="#" className="block hover:text-muted-foreground transition-colors">Store Locator</a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </nav>
  );
};

export default Navbar;
