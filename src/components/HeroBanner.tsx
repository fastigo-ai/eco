import { motion, useScroll, useTransform } from 'framer-motion';

const HeroBanner = () => {
  const { scrollY } = useScroll();
  
  // Logo transforms based on scroll
  const logoScale = useTransform(scrollY, [0, 300], [1, 0.3]);
  const logoOpacity = useTransform(scrollY, [0, 200], [1, 0]);
  const logoY = useTransform(scrollY, [0, 300], [0, -100]);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-muted">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=1920&q=80"
          alt="Luxury handbag"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-foreground/10" />
      </div>

      {/* Large Centered Logo */}
      <motion.div
        style={{ scale: logoScale, opacity: logoOpacity, y: logoY }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none z-10"
      >
        <h1 className="font-display text-[15vw] md:text-[12vw] font-semibold tracking-[0.2em] text-primary-foreground uppercase">
          LUXURIA
        </h1>
      </motion.div>

      {/* Hero Content */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 text-center z-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="font-display text-3xl md:text-4xl text-primary-foreground italic mb-6"
        >
          Luxuria Gift
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="flex gap-4 justify-center"
        >
          <a
            href="/category/women"
            className="px-8 py-3 bg-primary-foreground text-primary font-body text-sm tracking-[0.15em] uppercase hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
          >
            For Her
          </a>
          <a
            href="/category/men"
            className="px-8 py-3 bg-primary-foreground text-primary font-body text-sm tracking-[0.15em] uppercase hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
          >
            For Him
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroBanner;
