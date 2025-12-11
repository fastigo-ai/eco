import { useState, useEffect } from 'react';
import { Search, Heart, ShoppingBag, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const categories = ['New In', 'Handbags', 'Ready to Wear', 'Shoes', 'Accessories', 'Beauty'];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-background/95 backdrop-blur-md shadow-sm' 
          : 'bg-background'
      }`}
    >
      {/* Top announcement bar */}
      <div className="bg-primary text-primary-foreground text-center py-2 text-xs tracking-[0.2em] uppercase font-body">
        Complimentary Shipping on All Orders
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 hover:opacity-70 transition-opacity"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Left navigation - Desktop */}
          <div className="hidden lg:flex items-center space-x-8">
            {categories.slice(0, 3).map((cat) => (
              <a
                key={cat}
                href="#"
                className="text-xs tracking-[0.15em] uppercase font-body text-foreground hover:text-muted-foreground transition-colors duration-300 relative group"
              >
                {cat}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-foreground transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Logo */}
          <div className="absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0">
            <a href="/" className="block">
              <h1 className="font-display text-2xl lg:text-3xl font-semibold tracking-[0.1em] uppercase animate-logo-float">
                LUXURIA
              </h1>
            </a>
          </div>

          {/* Right navigation - Desktop */}
          <div className="hidden lg:flex items-center space-x-8">
            {categories.slice(3).map((cat) => (
              <a
                key={cat}
                href="#"
                className="text-xs tracking-[0.15em] uppercase font-body text-foreground hover:text-muted-foreground transition-colors duration-300 relative group"
              >
                {cat}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-foreground transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-4 lg:space-x-6">
            <button className="p-2 hover:opacity-70 transition-opacity">
              <Search size={20} strokeWidth={1.5} />
            </button>
            <button className="p-2 hover:opacity-70 transition-opacity hidden sm:block">
              <Heart size={20} strokeWidth={1.5} />
            </button>
            <button className="p-2 hover:opacity-70 transition-opacity relative">
              <ShoppingBag size={20} strokeWidth={1.5} />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary text-primary-foreground text-[10px] flex items-center justify-center">
                0
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden bg-background border-t border-border overflow-hidden transition-all duration-500 ${
          isMobileMenuOpen ? 'max-h-96' : 'max-h-0'
        }`}
      >
        <div className="container mx-auto px-4 py-6 space-y-4">
          {categories.map((cat) => (
            <a
              key={cat}
              href="#"
              className="block text-sm tracking-[0.15em] uppercase font-body py-2 hover:text-muted-foreground transition-colors"
            >
              {cat}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
