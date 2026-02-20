import { motion, useScroll, useTransform } from "framer-motion";

const HeroBanner = () => {
  const { scrollY } = useScroll();

  const logoScale = useTransform(scrollY, [0, 300], [1, 0.3]);
  const logoOpacity = useTransform(scrollY, [0, 200], [1, 0]);
  const logoY = useTransform(scrollY, [0, 300], [0, -100]);
  const bgScale = useTransform(scrollY, [0, 500], [1, 1.15]);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-muted">
      {/* Background Image with parallax */}
      <motion.div className="absolute inset-0" style={{ scale: bgScale }}>
        <img
          src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=1920&q=80"
          alt="Luxury handbag"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-foreground/10" />
      </motion.div>

      {/* Large Centered Logo */}
      <motion.div
        style={{ scale: logoScale, opacity: logoOpacity, y: logoY }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none z-10"
      >
        <motion.h1
          className="font-display text-[15vw] md:text-[12vw] font-semibold tracking-[0.2em] text-primary-foreground uppercase"
          initial={{ opacity: 0, scale: 0.8, letterSpacing: "0.5em" }}
          animate={{ opacity: 1, scale: 1, letterSpacing: "0.2em" }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          Oinori
        </motion.h1>
      </motion.div>

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none z-5">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white/30 rounded-full"
            style={{ left: `${15 + i * 15}%`, top: `${30 + (i % 3) * 20}%` }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.4,
            }}
          />
        ))}
      </div>

      {/* Hero Content */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 text-center z-20">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
          className="font-display text-3xl md:text-4xl text-primary-foreground italic mb-6"
        >
          Oinori Gift
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="flex gap-4 justify-center"
        >
          <motion.a
            href="/category/women"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-3 bg-primary-foreground text-primary font-body text-sm tracking-[0.15em] uppercase rounded-full hover:shadow-xl transition-shadow duration-300"
          >
            For Her
          </motion.a>
          <motion.a
            href="/category/men"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-3 border-2 border-primary-foreground text-primary-foreground font-body text-sm tracking-[0.15em] uppercase rounded-full hover:bg-primary-foreground hover:text-primary transition-all duration-300"
          >
            For Him
          </motion.a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      {/* <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center pt-2">
          <motion.div
            className="w-1 h-2 bg-white/60 rounded-full"
            animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
      </motion.div> */}
    </section>
  );
};

export default HeroBanner;
