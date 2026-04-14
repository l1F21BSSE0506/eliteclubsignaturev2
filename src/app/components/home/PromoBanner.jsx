import { Link } from "react-router";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
const PromoBanner = () => {
  return <section className="py-12 lg:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {
    /* Sale Banner */
  }
          <motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    className="relative overflow-hidden rounded-3xl bg-[#1a1a2e] p-8 sm:p-10 flex flex-col justify-between min-h-[220px]"
  >
            <div className="absolute right-0 top-0 bottom-0 w-48 opacity-10">
              <img
    src="https://images.unsplash.com/photo-1568907860157-0f603a7f4545?w=400&q=60"
    alt=""
    className="w-full h-full object-cover"
  />
            </div>
            <div className="relative z-10">
              <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase">
                Flash Sale
              </span>
              <h3 className="text-3xl sm:text-4xl font-black text-white mt-4 leading-tight">
                Up to{" "}
                <span className="text-[#C9A96E]">50% OFF</span>
              </h3>
              <p className="text-gray-400 text-sm mt-2">
                On selected items. Limited time offer!
              </p>
            </div>
            <Link
    to="/category/sale"
    className="relative z-10 mt-6 inline-flex items-center gap-2 bg-[#C9A96E] text-white px-6 py-3 rounded-full text-sm font-bold hover:bg-white hover:text-[#1a1a2e] transition-colors self-start group"
  >
              Shop Sale
              <ArrowRight
    size={14}
    className="group-hover:translate-x-1 transition-transform"
  />
            </Link>
          </motion.div>

          {
    /* New Arrivals Banner */
  }
          <motion.div
    initial={{ opacity: 0, x: 20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ delay: 0.1 }}
    className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#C9A96E] to-[#a07040] p-8 sm:p-10 flex flex-col justify-between min-h-[220px]"
  >
            <div className="absolute right-0 top-0 bottom-0 w-48 opacity-20">
              <img
    src="https://images.unsplash.com/photo-1764238385223-bb65063d9603?w=400&q=60"
    alt=""
    className="w-full h-full object-cover"
  />
            </div>
            <div className="relative z-10">
              <span className="bg-white text-[#C9A96E] text-xs font-bold px-3 py-1 rounded-full uppercase">
                Just Dropped
              </span>
              <h3 className="text-3xl sm:text-4xl font-black text-white mt-4 leading-tight">
                Summer 2025 <br />
                <span className="text-[#1a1a2e]">Collection</span>
              </h3>
              <p className="text-white/80 text-sm mt-2">
                Fresh styles. Premium quality. New season.
              </p>
            </div>
            <Link
    to="/category/new"
    className="relative z-10 mt-6 inline-flex items-center gap-2 bg-[#1a1a2e] text-white px-6 py-3 rounded-full text-sm font-bold hover:bg-white hover:text-[#1a1a2e] transition-colors self-start group"
  >
              New Arrivals
              <ArrowRight
    size={14}
    className="group-hover:translate-x-1 transition-transform"
  />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>;
};
export {
  PromoBanner
};
