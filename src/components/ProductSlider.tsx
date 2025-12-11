import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
  category: string;
}

const products: Product[] = [
  {
    id: 1,
    name: 'Dionysus Small Shoulder Bag',
    price: '$2,890',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&h=600&fit=crop',
    category: 'Handbags',
  },
  {
    id: 2,
    name: 'Silk Midi Dress',
    price: '$3,200',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&h=600&fit=crop',
    category: 'Ready to Wear',
  },
  {
    id: 3,
    name: 'Leather Ankle Boots',
    price: '$1,490',
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500&h=600&fit=crop',
    category: 'Shoes',
  },
  {
    id: 4,
    name: 'Pearl Embellished Earrings',
    price: '$890',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500&h=600&fit=crop',
    category: 'Jewelry',
  },
  {
    id: 5,
    name: 'Cashmere Coat',
    price: '$4,500',
    image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=500&h=600&fit=crop',
    category: 'Ready to Wear',
  },
  {
    id: 6,
    name: 'Leather Crossbody',
    price: '$1,890',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&h=600&fit=crop',
    category: 'Handbags',
  },
];

const ProductSlider = () => {
  const sliderRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (sliderRef.current) {
      const scrollAmount = 340;
      sliderRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-2 font-body">
              New Arrivals
            </p>
            <h2 className="font-display text-3xl lg:text-4xl font-light">
              The Latest Collection
            </h2>
          </div>
          <div className="hidden md:flex space-x-2">
            <button
              onClick={() => scroll('left')}
              className="w-12 h-12 border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
            >
              <ChevronLeft size={20} strokeWidth={1.5} />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-12 h-12 border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
            >
              <ChevronRight size={20} strokeWidth={1.5} />
            </button>
          </div>
        </div>

        <div
          ref={sliderRef}
          className="flex space-x-6 overflow-x-auto scrollbar-hide pb-4 -mx-4 px-4 snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {products.map((product, index) => (
            <div
              key={product.id}
              className="flex-shrink-0 w-72 lg:w-80 group cursor-pointer snap-start"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative overflow-hidden bg-secondary aspect-[4/5] mb-4">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-500" />
                <button className="absolute bottom-4 left-4 right-4 bg-background text-foreground py-3 text-xs tracking-[0.2em] uppercase opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 font-body">
                  Quick View
                </button>
              </div>
              <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-1 font-body">
                {product.category}
              </p>
              <h3 className="font-display text-lg font-medium mb-1 group-hover:text-muted-foreground transition-colors">
                {product.name}
              </h3>
              <p className="text-sm font-body">{product.price}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductSlider;
