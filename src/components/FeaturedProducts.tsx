import { Heart } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
  category: string;
  isNew?: boolean;
}

const featuredProducts: Product[] = [
  {
    id: 1,
    name: 'GG Marmont Mini Bag',
    price: '$2,350',
    image: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=500&h=600&fit=crop',
    category: 'Handbags',
    isNew: true,
  },
  {
    id: 2,
    name: 'Embroidered Tulle Gown',
    price: '$12,500',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=500&h=600&fit=crop',
    category: 'Ready to Wear',
  },
  {
    id: 3,
    name: 'Crystal Heel Pumps',
    price: '$1,290',
    image: 'https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?w=500&h=600&fit=crop',
    category: 'Shoes',
    isNew: true,
  },
  {
    id: 4,
    name: 'Velvet Blazer',
    price: '$2,890',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500&h=600&fit=crop',
    category: 'Ready to Wear',
  },
  {
    id: 5,
    name: 'Statement Necklace',
    price: '$3,450',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&h=600&fit=crop',
    category: 'Jewelry',
  },
  {
    id: 6,
    name: 'Leather Tote Bag',
    price: '$2,150',
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500&h=600&fit=crop',
    category: 'Handbags',
    isNew: true,
  },
];

const FeaturedProducts = () => {
  return (
    <section className="py-16 lg:py-24 bg-secondary/50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-2 font-body">
            Editor's Picks
          </p>
          <h2 className="font-display text-3xl lg:text-4xl font-light">
            Featured This Season
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-8">
          {featuredProducts.map((product, index) => (
            <div
              key={product.id}
              className="group cursor-pointer animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative overflow-hidden bg-background aspect-[4/5] mb-4">
                {product.isNew && (
                  <span className="absolute top-4 left-4 z-10 bg-primary text-primary-foreground text-[10px] tracking-[0.2em] uppercase px-3 py-1 font-body">
                    New
                  </span>
                )}
                <button className="absolute top-4 right-4 z-10 w-10 h-10 bg-background/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-background">
                  <Heart size={18} strokeWidth={1.5} />
                </button>
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <button className="w-full bg-primary text-primary-foreground py-3 text-xs tracking-[0.2em] uppercase font-body hover:bg-primary/90 transition-colors">
                    Add to Bag
                  </button>
                </div>
              </div>
              <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-1 font-body">
                {product.category}
              </p>
              <h3 className="font-display text-base lg:text-lg font-medium mb-1 group-hover:text-muted-foreground transition-colors">
                {product.name}
              </h3>
              <p className="text-sm font-body">{product.price}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="inline-flex items-center border border-primary px-8 py-4 text-xs tracking-[0.2em] uppercase font-body hover:bg-primary hover:text-primary-foreground transition-colors duration-300">
            View All Products
            <svg
              className="ml-3 w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
