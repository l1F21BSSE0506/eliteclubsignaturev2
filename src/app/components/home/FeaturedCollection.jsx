import { useState } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { ProductCard } from "../product/ProductCard";
import { products } from "../../data/products";
const tabs = ["All", "Women", "Men", "Kids"];
const FeaturedCollection = () => {
  const [activeTab, setActiveTab] = useState("All");
  const filtered = activeTab === "All" ? products.slice(0, 8) : products.filter((p) => p.category === activeTab.toLowerCase()).slice(0, 8);
  return <section className="py-16 lg:py-24 bg-[#fdf9f4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {
    /* Header */
  }
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <motion.p
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
    className="text-[#C9A96E] text-xs font-bold tracking-[0.4em] uppercase mb-3"
  >
              Handpicked for You
            </motion.p>
            <motion.h2
    initial={{ opacity: 0, y: 15 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: 0.1 }}
    className="text-3xl sm:text-4xl font-black text-[#1a1a2e]"
  >
              Featured Collection
            </motion.h2>
          </div>
          <Link
    to="/category/women"
    className="flex items-center gap-2 text-sm font-semibold text-[#1a1a2e] hover:text-[#C9A96E] transition-colors group"
  >
            View All Products
            <ArrowRight
    size={16}
    className="group-hover:translate-x-1 transition-transform"
  />
          </Link>
        </div>

        {
    /* Tabs */
  }
        <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2">
          {tabs.map((tab) => <button
    key={tab}
    onClick={() => setActiveTab(tab)}
    className={`relative flex-shrink-0 px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${activeTab === tab ? "bg-[#1a1a2e] text-white" : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"}`}
  >
              {tab}
              {activeTab === tab && <motion.div
    layoutId="activeTabIndicator"
    className="absolute inset-0 bg-[#1a1a2e] rounded-full -z-10"
  />}
            </button>)}
        </div>

        {
    /* Products Grid */
  }
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filtered.map((product, idx) => <ProductCard key={product.id} product={product} index={idx} />)}
        </div>

        {
    /* Load More */
  }
        <div className="text-center mt-12">
          <Link
    to="/category/women"
    className="inline-flex items-center gap-2 bg-white border-2 border-[#1a1a2e] text-[#1a1a2e] px-10 py-4 rounded-full font-bold text-sm uppercase tracking-wider hover:bg-[#1a1a2e] hover:text-white transition-all duration-300"
  >
            Browse All Products
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>;
};
export {
  FeaturedCollection
};
