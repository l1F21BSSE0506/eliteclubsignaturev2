import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "../../data/categories";
const Testimonials = () => {
  const [active, setActive] = useState(0);
  const prev = () => setActive((a) => (a - 1 + testimonials.length) % testimonials.length);
  const next = () => setActive((a) => (a + 1) % testimonials.length);
  const t = testimonials[active];
  return <section className="py-16 lg:py-24 bg-[#1a1a2e]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {
    /* Header */
  }
        <div className="text-center mb-14">
          <p className="text-[#C9A96E] text-xs font-bold tracking-[0.4em] uppercase mb-3">
            Customer Love
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-white">
            What Our Shoppers Say
          </h2>
        </div>

        {
    /* Stats Row */
  }
        <div className="grid grid-cols-3 gap-4 mb-14">
          {[
    { value: "50K+", label: "Happy Customers" },
    { value: "4.8\u2605", label: "Average Rating" },
    { value: "98%", label: "Would Recommend" }
  ].map((stat) => <div key={stat.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-black text-[#C9A96E]">
                {stat.value}
              </div>
              <div className="text-xs text-gray-400 mt-1">{stat.label}</div>
            </div>)}
        </div>

        {
    /* Testimonial Card */
  }
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
    key={active}
    initial={{ opacity: 0, x: 30 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -30 }}
    transition={{ duration: 0.4 }}
    className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 sm:p-12 text-center"
  >
              {
    /* Quote icon */
  }
              <div className="flex justify-center mb-6">
                <div className="w-12 h-12 bg-[#C9A96E]/20 rounded-full flex items-center justify-center">
                  <Quote size={24} className="text-[#C9A96E]" />
                </div>
              </div>

              {
    /* Stars */
  }
              <div className="flex items-center justify-center gap-1 mb-6">
                {Array.from({ length: 5 }).map((_, i) => <Star
    key={i}
    size={18}
    className={i < t.rating ? "text-[#C9A96E] fill-[#C9A96E]" : "text-gray-600"}
  />)}
              </div>

              {
    /* Review */
  }
              <p className="text-white/90 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto mb-8">
                "{t.review}"
              </p>

              {
    /* Customer */
  }
              <div className="flex items-center justify-center gap-4">
                <img
    src={t.avatar}
    alt={t.name}
    className="w-12 h-12 rounded-full object-cover border-2 border-[#C9A96E]"
  />
                <div className="text-left">
                  <p className="font-bold text-white text-sm">{t.name}</p>
                  <p className="text-xs text-gray-400">{t.location}</p>
                  <p className="text-xs text-[#C9A96E] mt-0.5">
                    Purchased: {t.product}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {
    /* Navigation */
  }
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
    onClick={prev}
    className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 hover:border-[#C9A96E] transition-all"
  >
              <ChevronLeft size={18} />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, idx) => <button
    key={idx}
    onClick={() => setActive(idx)}
    className={`transition-all duration-300 rounded-full ${idx === active ? "bg-[#C9A96E] w-6 h-2" : "bg-white/30 w-2 h-2 hover:bg-white/60"}`}
  />)}
            </div>
            <button
    onClick={next}
    className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 hover:border-[#C9A96E] transition-all"
  >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>;
};
export {
  Testimonials
};
