import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { heroSlides } from "../../data/categories";
const HeroSlider = () => {
  const [current, setCurrent] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const next = useCallback(() => {
    setCurrent((prev2) => (prev2 + 1) % heroSlides.length);
  }, []);
  const prev = () => {
    setCurrent((prev2) => (prev2 - 1 + heroSlides.length) % heroSlides.length);
  };
  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(next, 5e3);
    return () => clearInterval(timer);
  }, [isAutoPlaying, next]);
  const slide = heroSlides[current];
  return <section
    className="relative h-[75vh] min-h-[500px] max-h-[750px] overflow-hidden bg-[#1a1a2e]"
    onMouseEnter={() => setIsAutoPlaying(false)}
    onMouseLeave={() => setIsAutoPlaying(true)}
  >
      {
    /* Slides */
  }
      <AnimatePresence mode="wait">
        <motion.div
    key={current}
    initial={{ opacity: 0, scale: 1.04 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.98 }}
    transition={{ duration: 0.7, ease: "easeInOut" }}
    className="absolute inset-0"
  >
          <img
    src={slide.image}
    alt={slide.title}
    className="w-full h-full object-cover object-center"
  />
          {
    /* Gradient overlay */
  }
          <div className="absolute inset-0 bg-gradient-to-r from-[#1a1a2e]/85 via-[#1a1a2e]/40 to-transparent" />
        </motion.div>
      </AnimatePresence>

      {
    /* Content */
  }
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 w-full">
          <div className="max-w-lg">
            <AnimatePresence mode="wait">
              <motion.div
    key={`content-${current}`}
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.5, delay: 0.1 }}
  >
                {
    /* Badge */
  }
                <div className="inline-flex items-center gap-2 mb-4">
                  <span className="bg-[#C9A96E] text-white text-xs font-bold px-3 py-1 rounded-full tracking-wider uppercase">
                    {slide.badge}
                  </span>
                  <span className="bg-white/20 backdrop-blur text-white text-xs font-bold px-3 py-1 rounded-full tracking-wider uppercase">
                    {slide.discount}
                  </span>
                </div>

                {
    /* Title */
  }
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-3">
                  {slide.title}
                </h1>

                {
    /* Subtitle */
  }
                <p className="text-[#C9A96E] text-lg font-medium tracking-wide mb-4">
                  {slide.subtitle}
                </p>

                {
    /* Description */
  }
                <p className="text-white/80 text-sm sm:text-base leading-relaxed mb-8 max-w-sm">
                  {slide.description}
                </p>

                {
    /* CTAs */
  }
                <div className="flex items-center gap-4 flex-wrap">
                  <Link
    to={slide.ctaLink}
    className="group bg-[#C9A96E] text-white px-8 py-4 rounded-full font-bold text-sm uppercase tracking-wider hover:bg-white hover:text-[#1a1a2e] transition-all duration-300 flex items-center gap-2"
  >
                    {slide.cta}
                    <ArrowRight
    size={16}
    className="group-hover:translate-x-1 transition-transform"
  />
                  </Link>
                  <Link
    to="/category/sale"
    className="text-white font-medium text-sm border-b border-white/50 pb-0.5 hover:border-[#C9A96E] hover:text-[#C9A96E] transition-colors"
  >
                    View Sale Items
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {
    /* Navigation Arrows */
  }
      <button
    onClick={prev}
    className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white hover:text-[#1a1a2e] transition-all duration-200"
    aria-label="Previous slide"
  >
        <ChevronLeft size={20} />
      </button>
      <button
    onClick={next}
    className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white hover:text-[#1a1a2e] transition-all duration-200"
    aria-label="Next slide"
  >
        <ChevronRight size={20} />
      </button>

      {
    /* Dot Indicators */
  }
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {heroSlides.map((_, idx) => <button
    key={idx}
    onClick={() => setCurrent(idx)}
    className={`transition-all duration-300 rounded-full ${idx === current ? "bg-[#C9A96E] w-8 h-2" : "bg-white/40 hover:bg-white/70 w-2 h-2"}`}
    aria-label={`Go to slide ${idx + 1}`}
  />)}
      </div>
    </section>;
};
export {
  HeroSlider
};
