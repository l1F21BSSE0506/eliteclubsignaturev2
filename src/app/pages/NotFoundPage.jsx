import { Link } from "react-router";
import { motion } from "motion/react";
import { ArrowRight, Search } from "lucide-react";
const NotFoundPage = () => {
  return <div className="min-h-screen bg-gray-50 flex items-center justify-center py-20 px-4">
      <div className="text-center max-w-md">
        <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.5 }}
  >
          <div className="text-[10rem] font-black text-gray-200 leading-none select-none">
            404
          </div>
          <h1 className="text-2xl font-black text-[#1a1a2e] mb-3 -mt-6">
            Page Not Found
          </h1>
          <p className="text-gray-500 text-sm mb-8">
            The page you're looking for doesn't exist or has been moved. Let's
            get you back on track!
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
    to="/"
    className="inline-flex items-center justify-center gap-2 bg-[#1a1a2e] text-white px-8 py-4 rounded-full font-bold text-sm uppercase tracking-wider hover:bg-[#C9A96E] transition-colors"
  >
              Go Home
              <ArrowRight size={16} />
            </Link>
            <Link
    to="/category/women"
    className="inline-flex items-center justify-center gap-2 border-2 border-gray-200 text-gray-700 px-8 py-4 rounded-full font-bold text-sm uppercase tracking-wider hover:border-[#1a1a2e] transition-colors"
  >
              <Search size={16} />
              Browse Products
            </Link>
          </div>
        </motion.div>
      </div>
    </div>;
};
export {
  NotFoundPage
};
