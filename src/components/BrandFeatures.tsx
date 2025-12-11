import { Diamond, Leaf, Truck, Shield } from 'lucide-react';

const features = [
  {
    icon: Diamond,
    title: 'Luxury Quality',
    description: 'Exquisite craftsmanship in every detail',
  },
  {
    icon: Leaf,
    title: 'Premium Materials',
    description: 'Ethically sourced finest materials',
  },
  {
    icon: Truck,
    title: 'Express Delivery',
    description: 'Complimentary worldwide shipping',
  },
  {
    icon: Shield,
    title: 'Authenticity Guaranteed',
    description: 'Certificate with every purchase',
  },
];

const BrandFeatures = () => {
  return (
    <section className="py-16 lg:py-20 bg-secondary">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="text-center group animate-fade-in"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 mb-4 border border-border bg-background group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500">
                <feature.icon size={24} strokeWidth={1} />
              </div>
              <h3 className="font-display text-lg lg:text-xl font-medium mb-2">
                {feature.title}
              </h3>
              <p className="text-xs lg:text-sm text-muted-foreground font-body tracking-wide">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandFeatures;
