import { Link } from "react-router";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { categories } from "../../data/categories";
const CategorySection = () => {
  return <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {
    /* Header */
  }
        <div className="text-center mb-12">
          <motion.p
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="text-[#C9A96E] text-xs font-bold tracking-[0.4em] uppercase mb-3"
  >
            Explore Our Collections
          </motion.p>
          <motion.h2
    initial={{ opacity: 0, y: 15 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: 0.1 }}
    className="text-3xl sm:text-4xl font-black text-[#1a1a2e]"
  >
            Shop by Category
          </motion.h2>
        </div>

        {
    /* Category Grid */
  }
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {categories.map((cat, idx) => <motion.div
    key={cat.id}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: idx * 0.1 }}
  >
              <Link to={`/category/${cat.slug}`} className="group block">
                <div
    className={`relative overflow-hidden rounded-2xl ${idx === 0 ? "lg:row-span-2" : ""}`}
  >
                  <div className={`relative ${idx === 0 ? "aspect-[2/3]" : "aspect-[3/4]"} overflow-hidden bg-gray-100`}>
                    <img
    src={cat.image}
    alt={cat.name}
    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
  />
                    {
    /* Overlay */
  }
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a2e]/80 via-[#1a1a2e]/20 to-transparent" />

                    {
    /* Content */
  }
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <h3 className="text-white font-black text-xl sm:text-2xl uppercase tracking-wide">
                        {cat.name}
                      </h3>
                      <p className="text-white/70 text-xs mt-1">
                        {cat.productCount}+ Products
                      </p>
                      <div className="mt-3 flex items-center gap-1 text-[#C9A96E] text-xs font-bold uppercase tracking-wider group-hover:gap-3 transition-all duration-300">
                        <span>Shop Now</span>
                        <ArrowRight size={13} />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>)}
        </div>
      </div>
    </section>;
};
export {
  CategorySection
};
