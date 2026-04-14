import { Link } from "react-router";
import { Heart, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "../context/CartContext";
import { ProductCard } from "../components/product/ProductCard";

const WishlistPage = () => {
  const { state } = useCart();
  const { wishlist } = state;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
            <Link to="/" className="hover:text-[#C9A96E] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#1a1a2e] font-medium">Wishlist</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-[#1a1a2e]">
            Wishlist
            <span className="text-[#C9A96E] ml-2">({wishlist.length})</span>
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {wishlist.length === 0 ? (
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm px-6 py-16 text-center">
            <div className="w-20 h-20 mx-auto rounded-full bg-red-50 text-red-400 flex items-center justify-center mb-5">
              <Heart size={34} />
            </div>
            <h2 className="text-2xl font-black text-[#1a1a2e] mb-3">
              Your wishlist is empty
            </h2>
            <p className="text-gray-500 max-w-md mx-auto mb-8">
              Save the styles you love so customers can revisit them before
              checkout. This page is already connected to persisted frontend state.
            </p>
            <Link
              to="/category/women"
              className="inline-flex items-center gap-2 bg-[#1a1a2e] text-white px-8 py-4 rounded-full font-bold text-sm uppercase tracking-wider hover:bg-[#C9A96E] transition-colors"
            >
              Explore Products
              <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {wishlist.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        )}

        <div className="mt-10 bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-full bg-[#fdf6ec] text-[#C9A96E] flex items-center justify-center flex-shrink-0">
              <ShoppingBag size={18} />
            </div>
            <div>
              <h3 className="font-bold text-[#1a1a2e] mb-1">
                Future Full-Stack Ready
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                The wishlist already persists in local storage and can later be
                swapped to an authenticated API endpoint without redesigning the page.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export { WishlistPage };
