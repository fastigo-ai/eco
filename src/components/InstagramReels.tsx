import { useRef, useState, useCallback } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Heart,
  MessageCircle,
  Send,
  Instagram,
  Volume2,
  VolumeX,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const reels = [
  {
    id: 1,
    thumbnail:
      "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&q=80",
    video:
      "https://videos.pexels.com/video-files/4937126/4937126-uhd_1440_2560_30fps.mp4",
    title: "Summer Collection Lookbook",
    likes: "12.4K",
    views: "89K",
  },
  {
    id: 2,
    thumbnail:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&q=80",
    video:
      "https://videos.pexels.com/video-files/5765229/5765229-uhd_1440_2560_25fps.mp4",
    title: "Behind The Scenes",
    likes: "8.2K",
    views: "45K",
  },
  {
    id: 3,
    thumbnail:
      "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&q=80",
    video:
      "https://videos.pexels.com/video-files/6567961/6567961-uhd_1440_2560_30fps.mp4",
    title: "Styling Tips & Tricks",
    likes: "15.1K",
    views: "120K",
  },
  {
    id: 4,
    thumbnail:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=80",
    video:
      "https://videos.pexels.com/video-files/4625518/4625518-uhd_1440_2560_30fps.mp4",
    title: "New Drop Alert 🔥",
    likes: "22.3K",
    views: "200K",
  },
  {
    id: 5,
    thumbnail:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&q=80",
    video:
      "https://videos.pexels.com/video-files/4763824/4763824-uhd_1440_2560_24fps.mp4",
    title: "Get Ready With Me",
    likes: "9.7K",
    views: "67K",
  },
  {
    id: 6,
    thumbnail:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=400&q=80",
    video:
      "https://videos.pexels.com/video-files/5765229/5765229-uhd_1440_2560_25fps.mp4",
    title: "Accessories Haul",
    likes: "11.8K",
    views: "95K",
  },
];

const ReelCard = ({
  reel,
  index,
}: {
  reel: (typeof reels)[0];
  index: number;
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const handleMouseEnter = useCallback(() => {
    setIsHovered(true);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  }, []);

  const toggleMute = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMuted((prev) => !prev);
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
    }
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: index * 0.1, duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
      className="flex-shrink-0 w-56 lg:w-64 cursor-pointer snap-start"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        className="relative overflow-hidden rounded-2xl aspect-[9/16] bg-secondary shadow-lg"
        whileHover={{ scale: 1.03, y: -5 }}
        transition={{ duration: 0.3 }}
      >
        {/* Thumbnail */}
        <img
          src={reel.thumbnail}
          alt={reel.title}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${isHovered ? "opacity-0" : "opacity-100"}`}
        />

        {/* Video */}
        <video
          ref={videoRef}
          src={reel.video}
          muted={isMuted}
          loop
          playsInline
          preload="none"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${isHovered ? "opacity-100" : "opacity-0"}`}
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/20" />

        {/* Playing indicator */}
        <AnimatePresence>
          {!isHovered && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30">
                <Play size={22} className="text-white ml-1" fill="white" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Live playing bar animation */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute top-3 left-3 flex items-center gap-1.5"
            >
              <div className="flex items-end gap-[2px] h-4">
                {[0, 1, 2, 3].map((i) => (
                  <motion.div
                    key={i}
                    className="w-[3px] bg-white rounded-full"
                    animate={{ height: ["4px", "14px", "6px", "12px", "4px"] }}
                    transition={{
                      duration: 0.8,
                      repeat: Infinity,
                      delay: i * 0.15,
                      ease: "easeInOut",
                    }}
                  />
                ))}
              </div>
              <span className="text-white text-[10px] font-body font-medium">
                Playing
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mute button */}
        <AnimatePresence>
          {isHovered && (
            <motion.button
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              onClick={toggleMute}
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center hover:bg-black/60 transition-colors z-10"
            >
              {isMuted ? (
                <VolumeX size={14} className="text-white" />
              ) : (
                <Volume2 size={14} className="text-white" />
              )}
            </motion.button>
          )}
        </AnimatePresence>

        {/* Side actions */}
        <motion.div
          className="absolute right-3 bottom-20 flex flex-col gap-4"
          initial={false}
          animate={isHovered ? { opacity: 1, x: 0 } : { opacity: 0, x: 10 }}
          transition={{ duration: 0.3, staggerChildren: 0.05 }}
        >
          {[Heart, MessageCircle, Send].map((Icon, i) => (
            <motion.button
              key={i}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/40 transition-colors"
            >
              <Icon size={16} className="text-white" />
            </motion.button>
          ))}
        </motion.div>

        {/* Bottom info */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <motion.p
            className="text-white text-sm font-medium font-body mb-2 line-clamp-2"
            animate={isHovered ? { y: 0 } : { y: 0 }}
          >
            {reel.title}
          </motion.p>
          <div className="flex items-center gap-3 text-white/70 text-xs font-body">
            <span className="flex items-center gap-1">
              <Heart size={12} fill="currentColor" /> {reel.likes}
            </span>
            <span className="flex items-center gap-1">
              <Play size={12} fill="currentColor" /> {reel.views}
            </span>
          </div>

          {/* Progress bar */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0, scaleX: 0 }}
                animate={{ opacity: 1, scaleX: 1 }}
                exit={{ opacity: 0 }}
                className="mt-3 h-[2px] bg-white/20 rounded-full overflow-hidden origin-left"
              >
                <motion.div
                  className="h-full bg-white rounded-full"
                  animate={{ width: ["0%", "100%"] }}
                  transition={{ duration: 8, ease: "linear", repeat: Infinity }}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
};

const InstagramReels = () => {
  const sliderRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (sliderRef.current) {
      const scrollAmount = 280;
      sliderRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="py-16 lg:py-24 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[hsl(var(--gold))] to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[hsl(var(--gold))] to-transparent" />

      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          className="flex items-end justify-between mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4">
            <motion.div
              className="w-12 h-12 rounded-full bg-gradient-to-br from-[hsl(330,80%,60%)] via-[hsl(350,80%,55%)] to-[hsl(38,90%,55%)] flex items-center justify-center p-[2px]"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            >
              <div className="w-full h-full rounded-full bg-background flex items-center justify-center">
                <Instagram size={20} className="text-foreground" />
              </div>
            </motion.div>
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-1 font-body">
                @Oinori .official
              </p>
              <h2 className="font-display text-3xl lg:text-4xl font-light">
                Our Reels
              </h2>
            </div>
          </div>
          <div className="hidden md:flex space-x-2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => scroll("left")}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
            >
              <ChevronLeft size={18} strokeWidth={1.5} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => scroll("right")}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
            >
              <ChevronRight size={18} strokeWidth={1.5} />
            </motion.button>
          </div>
        </motion.div>

        <div
          ref={sliderRef}
          className="flex space-x-4 overflow-x-auto scrollbar-hide pb-4 -mx-4 px-4 snap-x snap-mandatory"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {reels.map((reel, index) => (
            <ReelCard key={reel.id} reel={reel} index={index} />
          ))}
        </div>

        <motion.div
          className="text-center mt-10"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <motion.a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-[hsl(330,80%,60%)] via-[hsl(350,80%,55%)] to-[hsl(38,90%,55%)] text-white px-8 py-3 rounded-full text-xs tracking-[0.15em] uppercase font-body hover:shadow-lg hover:shadow-[hsl(330,80%,60%)]/25 transition-shadow duration-300"
          >
            <Instagram size={16} />
            Follow Us on Instagram
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default InstagramReels;
