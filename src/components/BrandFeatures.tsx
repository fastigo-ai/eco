import { Diamond, Leaf, Truck, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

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
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              className="text-center group"
            >
              <motion.div 
                className="inline-flex items-center justify-center w-16 h-16 mb-4 rounded-full border border-border bg-background group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <feature.icon size={24} strokeWidth={1} />
              </motion.div>
              <h3 className="font-display text-lg lg:text-xl font-medium mb-2">
                {feature.title}
              </h3>
              <p className="text-xs lg:text-sm text-muted-foreground font-body tracking-wide">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandFeatures;
