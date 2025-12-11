import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, SlidersHorizontal, X } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { products, categories, getProductsByCategory } from '@/data/products';
import { useCart } from '@/hooks/useCart';

const ITEMS_PER_PAGE = 6;

const Category = () => {
  const { slug } = useParams<{ slug: string }>();
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState('newest');
  const [showFilters, setShowFilters] = useState(false);
  const { addToCart } = useCart();

  const category = categories.find(c => c.id === slug);
  const categoryProducts = slug === 'new' 
    ? products.filter(p => p.isNew) 
    : getProductsByCategory(slug || '');

  const sortedProducts = useMemo(() => {
    const sorted = [...categoryProducts];
    switch (sortBy) {
      case 'price-low':
        return sorted.sort((a, b) => a.price - b.price);
      case 'price-high':
        return sorted.sort((a, b) => b.price - a.price);
      case 'name':
        return sorted.sort((a, b) => a.name.localeCompare(b.name));
      default:
        return sorted;
    }
  }, [categoryProducts, sortBy]);

  const totalPages = Math.ceil(sortedProducts.length / ITEMS_PER_PAGE);
  const paginatedProducts = sortedProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-24 lg:pt-28">
        {/* Breadcrumb */}
        <div className="container mx-auto px-4 lg:px-8 py-4">
          <div className="flex items-center gap-2 text-xs tracking-wider uppercase text-muted-foreground">
            <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
            <ChevronRight size={12} />
            <span className="text-foreground">{category?.name || (slug === 'new' ? 'New In' : slug)}</span>
          </div>
        </div>

        {/* Category Header */}
        <div className="container mx-auto px-4 lg:px-8 py-8">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-4xl md:text-5xl text-center mb-4"
          >
            {category?.name || (slug === 'new' ? 'New In' : slug?.replace('-', ' '))}
          </motion.h1>
          <p className="text-center text-muted-foreground font-body text-sm max-w-2xl mx-auto">
            Discover our curated collection of luxury pieces, crafted with exceptional materials and timeless design.
          </p>
        </div>

        {/* Filters Bar */}
        <div className="container mx-auto px-4 lg:px-8 py-4 border-y border-border">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 text-xs tracking-wider uppercase font-body hover:text-muted-foreground transition-colors"
            >
              <SlidersHorizontal size={16} />
              Filters
            </button>
            <div className="flex items-center gap-4">
              <span className="text-xs text-muted-foreground">{sortedProducts.length} Items</span>
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-xs tracking-wider uppercase bg-transparent border-none focus:outline-none cursor-pointer"
              >
                <option value="newest">Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name</option>
              </select>
            </div>
          </div>
        </div>

        {/* Filter Panel */}
        <motion.div 
          initial={{ height: 0 }}
          animate={{ height: showFilters ? 'auto' : 0 }}
          className="overflow-hidden bg-muted"
        >
          <div className="container mx-auto px-4 lg:px-8 py-6">
            <div className="flex justify-between items-start">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                <div>
                  <h4 className="text-xs tracking-wider uppercase font-semibold mb-3">Size</h4>
                  {['XS', 'S', 'M', 'L', 'XL'].map(size => (
                    <label key={size} className="flex items-center gap-2 text-sm mb-2 cursor-pointer">
                      <input type="checkbox" className="accent-foreground" />
                      {size}
                    </label>
                  ))}
                </div>
                <div>
                  <h4 className="text-xs tracking-wider uppercase font-semibold mb-3">Color</h4>
                  {['Black', 'White', 'Brown', 'Gold'].map(color => (
                    <label key={color} className="flex items-center gap-2 text-sm mb-2 cursor-pointer">
                      <input type="checkbox" className="accent-foreground" />
                      {color}
                    </label>
                  ))}
                </div>
              </div>
              <button onClick={() => setShowFilters(false)}>
                <X size={20} />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Products Grid */}
        <div className="container mx-auto px-4 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {paginatedProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <Link to={`/product/${product.id}`} className="block">
                  <div className="relative aspect-[3/4] overflow-hidden bg-muted mb-4">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {product.isNew && (
                      <span className="absolute top-4 left-4 bg-foreground text-background text-[10px] tracking-wider uppercase px-3 py-1">
                        New
                      </span>
                    )}
                    <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-300" />
                  </div>
                  <h3 className="font-body text-sm tracking-wide mb-2">{product.name}</h3>
                  <div className="flex items-center gap-2">
                    <span className="font-body text-sm">${product.price.toLocaleString()}</span>
                    {product.originalPrice && (
                      <span className="font-body text-sm text-muted-foreground line-through">
                        ${product.originalPrice.toLocaleString()}
                      </span>
                    )}
                  </div>
                </Link>
                <button 
                  onClick={() => addToCart(product)}
                  className="w-full mt-4 py-3 border border-foreground text-xs tracking-wider uppercase hover:bg-foreground hover:text-background transition-colors duration-300"
                >
                  Add to Bag
                </button>
              </motion.div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 mt-16">
              <button
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 text-xs tracking-wider uppercase disabled:opacity-30 hover:text-muted-foreground transition-colors"
              >
                Previous
              </button>
              
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-10 h-10 text-sm ${
                    currentPage === page 
                      ? 'bg-foreground text-background' 
                      : 'hover:bg-muted transition-colors'
                  }`}
                >
                  {page}
                </button>
              ))}
              
              <button
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="px-4 py-2 text-xs tracking-wider uppercase disabled:opacity-30 hover:text-muted-foreground transition-colors"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Category;
