import { useState } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { Heart, ShoppingBag, Eye, Star } from "lucide-react";
import { useCart } from "../../context/CartContext";
const ProductCard = ({ product, index = 0 }) => {
  const [imgIdx, setImgIdx] = useState(0);
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const inWishlist = isInWishlist(product.id);
  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart({
      product,
      quantity: 1,
      selectedSize: product.sizes[2] || product.sizes[0],
      selectedColor: product.colors[0]
    });
  };
  const handleWishlist = (e) => {
    e.preventDefault();
    toggleWishlist(product);
  };
  return <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4, delay: index * 0.07 }}
    className="group"
  >
      <Link to={`/product/${product.id}`} className="block">
        {
    /* Image Container */
  }
        <div className="relative overflow-hidden rounded-2xl bg-gray-100 aspect-[3/4]">
          <img
    src={product.images[imgIdx]}
    alt={product.name}
    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
    onMouseEnter={() => product.images.length > 1 && setImgIdx(1)}
    onMouseLeave={() => setImgIdx(0)}
  />

          {
    /* Badges */
  }
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.isNew && <span className="bg-[#1a1a2e] text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                New
              </span>}
            {product.isBestseller && <span className="bg-[#C9A96E] text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                Bestseller
              </span>}
            {product.discount && <span className="bg-red-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                -{product.discount}%
              </span>}
          </div>

          {
    /* Action buttons */
  }
          <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-200 translate-x-4 group-hover:translate-x-0">
            <motion.button
    whileTap={{ scale: 0.9 }}
    onClick={handleWishlist}
    className={`w-9 h-9 rounded-full flex items-center justify-center shadow-md transition-colors ${inWishlist ? "bg-red-500 text-white" : "bg-white text-gray-700 hover:bg-red-50 hover:text-red-500"}`}
    aria-label="Add to wishlist"
  >
              <Heart size={15} fill={inWishlist ? "currentColor" : "none"} />
            </motion.button>
            <Link
    to={`/product/${product.id}`}
    className="w-9 h-9 bg-white text-gray-700 rounded-full flex items-center justify-center shadow-md hover:bg-[#1a1a2e] hover:text-white transition-colors"
    aria-label="Quick view"
    onClick={(e) => e.stopPropagation()}
  >
              <Eye size={15} />
            </Link>
          </div>

          {
    /* Add to cart button */
  }
          <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <button
    onClick={handleAddToCart}
    className="w-full bg-[#1a1a2e] text-white py-3.5 flex items-center justify-center gap-2 text-sm font-semibold hover:bg-[#C9A96E] transition-colors"
  >
              <ShoppingBag size={16} />
              Add to Bag
            </button>
          </div>
        </div>

        {
    /* Info */
  }
        <div className="mt-3 px-1">
          <p className="text-xs text-[#C9A96E] uppercase tracking-widest font-medium mb-1">
            {product.subcategory}
          </p>
          <h3 className="text-sm font-semibold text-[#1a1a2e] line-clamp-1 group-hover:text-[#C9A96E] transition-colors">
            {product.name}
          </h3>

          {
    /* Rating */
  }
          <div className="flex items-center gap-1.5 mt-1.5">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => <Star
    key={i}
    size={11}
    className={i < Math.floor(product.rating) ? "text-[#C9A96E] fill-[#C9A96E]" : "text-gray-300"}
  />)}
            </div>
            <span className="text-xs text-gray-500">({product.reviews})</span>
          </div>

          {
    /* Price */
  }
          <div className="flex items-center gap-2 mt-2">
            <span className="font-bold text-[#1a1a2e] text-sm">
              PKR {product.price.toLocaleString()}
            </span>
            {product.originalPrice && <span className="text-xs text-gray-400 line-through">
                PKR {product.originalPrice.toLocaleString()}
              </span>}
          </div>

          {
    /* Colors */
  }
          <div className="flex items-center gap-1.5 mt-2">
            {product.colors.slice(0, 4).map((color) => <div
    key={color}
    title={color}
    className="w-3.5 h-3.5 rounded-full border border-gray-300 cursor-pointer hover:scale-110 transition-transform"
    style={{ backgroundColor: colorToHex(color) }}
  />)}
            {product.colors.length > 4 && <span className="text-xs text-gray-400">+{product.colors.length - 4}</span>}
          </div>
        </div>
      </Link>
    </motion.div>;
};
const colorToHex = (color) => {
  const colorMap = {
    Peach: "#FFCBA4",
    "Mint Green": "#98FF98",
    Ivory: "#FFFFF0",
    "Navy Blue": "#000080",
    Burgundy: "#800020",
    "Forest Green": "#228B22",
    "Rose Gold": "#B76E79",
    Emerald: "#50C878",
    Black: "#000000",
    White: "#FFFFFF",
    "Sky Blue": "#87CEEB",
    Beige: "#F5F5DC",
    Olive: "#808000",
    Pink: "#FFC0CB",
    Yellow: "#FFFF00",
    Purple: "#800080",
    Orange: "#FFA500",
    Red: "#FF0000",
    Maroon: "#800000",
    Gold: "#FFD700",
    "Custom": "#C9A96E",
    "Off-White": "#FAF9F6",
    "Light Blue": "#ADD8E6",
    Grey: "#808080",
    Coral: "#FF7F7F",
    Lavender: "#E6E6FA",
    Teal: "#008080",
    Mustard: "#FFDB58",
    "Powder Blue": "#B0E0E6",
    "Blush Pink": "#FF9EAF",
    "Deep Purple": "#673AB7",
    "Midnight Blue": "#191970",
    Sand: "#C2B280",
    "Slate Grey": "#708090",
    "Olive Green": "#6B8E23",
    "Lemon Yellow": "#FFF44F"
  };
  return colorMap[color] || "#C9A96E";
};
export {
  ProductCard
};
