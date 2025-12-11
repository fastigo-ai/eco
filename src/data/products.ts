export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  isNew?: boolean;
  description?: string;
  details?: string[];
  sizes?: string[];
  colors?: string[];
}

export const products: Product[] = [
  {
    id: 1,
    name: "Leather Crossbody Bag",
    price: 2890,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&q=80",
    category: "handbags",
    isNew: true,
    description: "Crafted from premium Italian leather, this crossbody bag features a sleek silhouette with adjustable strap.",
    details: ["Italian calfskin leather", "Gold-toned hardware", "Interior zip pocket", "Adjustable strap"],
    sizes: ["Small", "Medium"],
    colors: ["Black", "Tan", "Burgundy"]
  },
  {
    id: 2,
    name: "Silk Evening Dress",
    price: 4500,
    originalPrice: 5200,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&q=80",
    category: "ready-to-wear",
    description: "An exquisite silk evening dress with flowing silhouette and delicate embroidery.",
    details: ["100% Mulberry silk", "Hand-embroidered details", "Hidden back zipper", "Fully lined"],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Midnight Blue", "Champagne", "Black"]
  },
  {
    id: 3,
    name: "Pointed Heel Pumps",
    price: 890,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&q=80",
    category: "shoes",
    isNew: true,
    description: "Classic pointed-toe pumps with stiletto heel, perfect for any occasion.",
    details: ["Patent leather upper", "Leather sole", "85mm heel height", "Cushioned insole"],
    sizes: ["35", "36", "37", "38", "39", "40", "41"],
    colors: ["Black", "Nude", "Red"]
  },
  {
    id: 4,
    name: "Pearl Drop Earrings",
    price: 1250,
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&q=80",
    category: "accessories",
    description: "Elegant pearl drop earrings with 18k gold setting.",
    details: ["Freshwater pearls", "18k gold setting", "Butterfly clasp", "Gift box included"],
    colors: ["White Pearl", "Black Pearl"]
  },
  {
    id: 5,
    name: "Cashmere Sweater",
    price: 1850,
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&q=80",
    category: "ready-to-wear",
    isNew: true,
    description: "Luxuriously soft cashmere sweater in a timeless crew neck style.",
    details: ["100% Grade-A cashmere", "Ribbed cuffs and hem", "Relaxed fit", "Dry clean only"],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Ivory", "Camel", "Grey", "Black"]
  },
  {
    id: 6,
    name: "Signature Perfume",
    price: 320,
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&q=80",
    category: "beauty",
    description: "An intoxicating blend of jasmine, rose, and sandalwood.",
    details: ["100ml Eau de Parfum", "Top notes: Bergamot, Pink Pepper", "Heart: Jasmine, Rose", "Base: Sandalwood, Musk"],
    sizes: ["50ml", "100ml"]
  },
  {
    id: 7,
    name: "Leather Tote Bag",
    price: 3200,
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400&q=80",
    category: "handbags",
    description: "Spacious leather tote with elegant gold hardware and interior organization.",
    details: ["Italian pebbled leather", "Zip-top closure", "Interior pockets", "Removable pouch"],
    colors: ["Black", "Cognac", "Navy"]
  },
  {
    id: 8,
    name: "Ankle Strap Sandals",
    price: 750,
    image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=400&q=80",
    category: "shoes",
    description: "Strappy sandals with delicate ankle strap and block heel.",
    details: ["Nappa leather", "Adjustable ankle strap", "65mm block heel", "Leather sole"],
    sizes: ["35", "36", "37", "38", "39", "40"],
    colors: ["Gold", "Silver", "Black"]
  },
  {
    id: 9,
    name: "Wool Blazer",
    price: 2400,
    originalPrice: 2800,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&q=80",
    category: "ready-to-wear",
    description: "Impeccably tailored wool blazer with peak lapels.",
    details: ["Virgin wool blend", "Fully lined", "Two-button closure", "Flap pockets"],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Black", "Navy", "Charcoal"]
  },
  {
    id: 10,
    name: "Diamond Tennis Bracelet",
    price: 8500,
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&q=80",
    category: "accessories",
    isNew: true,
    description: "Stunning diamond tennis bracelet in 18k white gold.",
    details: ["18k white gold", "3.5 carat total weight", "VS clarity diamonds", "Safety clasp"],
    sizes: ["6.5 inches", "7 inches", "7.5 inches"]
  },
  {
    id: 11,
    name: "Lipstick Collection",
    price: 180,
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400&q=80",
    category: "beauty",
    description: "Set of 4 luxurious matte lipsticks in curated shades.",
    details: ["Long-wearing formula", "Hydrating ingredients", "Full coverage", "Set of 4 shades"],
    colors: ["Rouge Set", "Nude Set", "Berry Set"]
  },
  {
    id: 12,
    name: "Leather Loafers",
    price: 680,
    image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=400&q=80",
    category: "shoes",
    description: "Classic penny loafers crafted from supple leather.",
    details: ["Calfskin leather", "Leather lining", "Stacked heel", "Blake construction"],
    sizes: ["35", "36", "37", "38", "39", "40", "41"],
    colors: ["Black", "Brown", "Burgundy"]
  }
];

export const categories = [
  { id: "handbags", name: "Handbags", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&q=80" },
  { id: "ready-to-wear", name: "Ready to Wear", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80" },
  { id: "shoes", name: "Shoes", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=80" },
  { id: "accessories", name: "Accessories", image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80" },
  { id: "beauty", name: "Beauty", image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&q=80" },
];

export const getProductsByCategory = (category: string) => {
  return products.filter(p => p.category === category);
};

export const getProductById = (id: number) => {
  return products.find(p => p.id === id);
};
