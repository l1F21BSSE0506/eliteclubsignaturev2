import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import {
  Heart,
  ShoppingBag,
  Star,
  ChevronLeft,
  ChevronRight,
  Share2,
  Truck,
  RotateCcw,
  Shield,
  Minus,
  Plus,
  Check,
  Info
} from "lucide-react";
import { getProductById, products } from "../data/products";
import { useCart } from "../context/CartContext";
import { ProductCard } from "../components/product/ProductCard";
const ProductDetailPage = () => {
  const { id } = useParams();
  const product = getProductById(id || "");
  const { addToCart, toggleWishlist, isInWishlist, openCart } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [addedToCart, setAddedToCart] = useState(false);
  const [sizeError, setSizeError] = useState(false);
  const inWishlist = product ? isInWishlist(product.id) : false;
  useEffect(() => {
    if (product) {
      document.title = `${product.name} — Elite Club Signature`;
      setSelectedColor(product.colors[0]);
      setSelectedSize("");
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [product]);
  if (!product) {
    return <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-700 mb-2">Product Not Found</h2>
          <Link to="/" className="text-[#C9A96E] hover:underline">
            Go back to Home
          </Link>
        </div>
      </div>;
  }
  const relatedProducts = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError(true);
      setTimeout(() => setSizeError(false), 2e3);
      return;
    }
    addToCart({
      product,
      quantity,
      selectedSize,
      selectedColor
    });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2500);
  };
  const handleBuyNow = () => {
    if (!selectedSize) {
      setSizeError(true);
      setTimeout(() => setSizeError(false), 2e3);
      return;
    }
    addToCart({ product, quantity, selectedSize, selectedColor });
    openCart();
  };
  const colorToHex = {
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
    Custom: "#C9A96E",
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
  return <div className="min-h-screen bg-white">
      {
    /* Breadcrumb */
  }
      <div className="bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <Link to="/" className="hover:text-[#C9A96E] transition-colors">Home</Link>
            <span>/</span>
            <Link
    to={`/category/${product.category}`}
    className="hover:text-[#C9A96E] transition-colors capitalize"
  >
              {product.category}
            </Link>
            <span>/</span>
            <span className="text-[#1a1a2e] font-medium line-clamp-1">{product.name}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          {
    /* Images */
  }
          <div className="flex flex-col gap-4">
            {
    /* Main Image */
  }
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-gray-100">
              <AnimatePresence mode="wait">
                <motion.img
    key={selectedImage}
    src={product.images[selectedImage]}
    alt={product.name}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.3 }}
    className="w-full h-full object-cover"
  />
              </AnimatePresence>

              {
    /* Nav arrows */
  }
              {product.images.length > 1 && <>
                  <button
    onClick={() => setSelectedImage(
      (prev) => (prev - 1 + product.images.length) % product.images.length
    )}
    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/90 rounded-full flex items-center justify-center shadow hover:bg-white transition-colors"
  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
    onClick={() => setSelectedImage((prev) => (prev + 1) % product.images.length)}
    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/90 rounded-full flex items-center justify-center shadow hover:bg-white transition-colors"
  >
                    <ChevronRight size={18} />
                  </button>
                </>}

              {
    /* Badges */
  }
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.isNew && <span className="bg-[#1a1a2e] text-white text-xs font-bold px-3 py-1 rounded-full">New</span>}
                {product.discount && <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    -{product.discount}% OFF
                  </span>}
              </div>
            </div>

            {
    /* Thumbnails */
  }
            {product.images.length > 1 && <div className="flex gap-3">
                {product.images.map((img, idx) => <button
    key={idx}
    onClick={() => setSelectedImage(idx)}
    className={`relative w-20 aspect-square rounded-xl overflow-hidden border-2 transition-all ${selectedImage === idx ? "border-[#C9A96E]" : "border-transparent hover:border-gray-300"}`}
  >
                    <img
    src={img}
    alt={`View ${idx + 1}`}
    className="w-full h-full object-cover"
  />
                  </button>)}
              </div>}
          </div>

          {
    /* Product Info */
  }
          <div className="lg:pt-4">
            {
    /* Category & Name */
  }
            <p className="text-[#C9A96E] text-xs font-bold tracking-[0.3em] uppercase mb-2">
              {product.subcategory}
            </p>
            <h1 className="text-2xl sm:text-3xl font-black text-[#1a1a2e] leading-tight mb-4">
              {product.name}
            </h1>

            {
    /* Rating */
  }
            <div className="flex items-center gap-3 mb-5">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => <Star
    key={i}
    size={16}
    className={i < Math.floor(product.rating) ? "text-[#C9A96E] fill-[#C9A96E]" : "text-gray-300"}
  />)}
              </div>
              <span className="text-sm font-medium text-gray-700">
                {product.rating}
              </span>
              <span className="text-sm text-gray-500">
                ({product.reviews} reviews)
              </span>
            </div>

            {
    /* Price */
  }
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl font-black text-[#1a1a2e]">
                PKR {product.price.toLocaleString()}
              </span>
              {product.originalPrice && <>
                  <span className="text-lg text-gray-400 line-through">
                    PKR {product.originalPrice.toLocaleString()}
                  </span>
                  <span className="bg-red-100 text-red-600 text-sm font-bold px-2 py-0.5 rounded">
                    Save {product.discount}%
                  </span>
                </>}
            </div>

            {
    /* Color Selector */
  }
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-sm font-bold text-[#1a1a2e] uppercase tracking-wide">
                  Color:
                </span>
                <span className="text-sm text-gray-600">{selectedColor}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => <button
    key={color}
    onClick={() => setSelectedColor(color)}
    title={color}
    className={`w-8 h-8 rounded-full border-2 transition-all ${selectedColor === color ? "border-[#1a1a2e] scale-110" : "border-transparent hover:border-gray-300"}`}
    style={{ backgroundColor: colorToHex[color] || "#C9A96E" }}
  >
                    {selectedColor === color && <Check
    size={14}
    className={`mx-auto ${["White", "Ivory", "Off-White", "Lemon Yellow"].includes(color) ? "text-gray-800" : "text-white"}`}
  />}
                  </button>)}
              </div>
            </div>

            {
    /* Size Selector */
  }
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-bold text-[#1a1a2e] uppercase tracking-wide">
                  Size:
                </span>
                <button className="flex items-center gap-1 text-xs text-[#C9A96E] hover:underline font-medium">
                  <Info size={11} />
                  Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => <button
    key={size}
    onClick={() => {
      setSelectedSize(size);
      setSizeError(false);
    }}
    className={`px-4 py-2 rounded-xl text-sm font-semibold border-2 transition-all ${selectedSize === size ? "bg-[#1a1a2e] text-white border-[#1a1a2e]" : sizeError ? "border-red-400 text-gray-700 hover:border-[#C9A96E]" : "border-gray-200 text-gray-700 hover:border-[#C9A96E]"}`}
  >
                    {size}
                  </button>)}
              </div>
              <AnimatePresence>
                {sizeError && <motion.p
    initial={{ opacity: 0, y: -5 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0 }}
    className="text-red-500 text-xs mt-2 font-medium"
  >
                    Please select a size to continue
                  </motion.p>}
              </AnimatePresence>
            </div>

            {
    /* Quantity */
  }
            <div className="mb-7">
              <span className="text-sm font-bold text-[#1a1a2e] uppercase tracking-wide mb-3 block">
                Quantity:
              </span>
              <div className="inline-flex items-center border-2 border-gray-200 rounded-xl overflow-hidden">
                <button
    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
    className="px-4 py-3 hover:bg-gray-100 transition-colors"
  >
                  <Minus size={14} />
                </button>
                <span className="px-6 py-3 font-bold text-[#1a1a2e] min-w-[60px] text-center">
                  {quantity}
                </span>
                <button
    onClick={() => setQuantity((q) => q + 1)}
    className="px-4 py-3 hover:bg-gray-100 transition-colors"
  >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            {
    /* Action Buttons */
  }
            <div className="flex gap-3 mb-6">
              <motion.button
    onClick={handleAddToCart}
    whileTap={{ scale: 0.97 }}
    className={`flex-1 py-4 rounded-full font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${addedToCart ? "bg-green-500 text-white" : "bg-[#1a1a2e] text-white hover:bg-[#C9A96E]"}`}
  >
                <AnimatePresence mode="wait">
                  {addedToCart ? <motion.span
    key="added"
    initial={{ opacity: 0, y: 5 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0 }}
    className="flex items-center gap-2"
  >
                      <Check size={16} /> Added to Bag!
                    </motion.span> : <motion.span
    key="add"
    className="flex items-center gap-2"
  >
                      <ShoppingBag size={16} /> Add to Bag
                    </motion.span>}
                </AnimatePresence>
              </motion.button>

              <button
    onClick={() => toggleWishlist(product)}
    className={`w-14 h-14 rounded-full border-2 flex items-center justify-center transition-all ${inWishlist ? "border-red-500 bg-red-50 text-red-500" : "border-gray-200 text-gray-500 hover:border-red-400 hover:text-red-400"}`}
  >
                <Heart size={20} fill={inWishlist ? "currentColor" : "none"} />
              </button>

              <button className="w-14 h-14 rounded-full border-2 border-gray-200 flex items-center justify-center text-gray-500 hover:border-[#C9A96E] hover:text-[#C9A96E] transition-all">
                <Share2 size={18} />
              </button>
            </div>

            {
    /* Buy Now */
  }
            <button
    onClick={handleBuyNow}
    className="w-full border-2 border-[#1a1a2e] text-[#1a1a2e] py-4 rounded-full font-bold text-sm uppercase tracking-wider hover:bg-[#1a1a2e] hover:text-white transition-all mb-6"
  >
              Buy Now
            </button>

            {
    /* Trust Features */
  }
            <div className="grid grid-cols-3 gap-4 py-5 border-t border-gray-100 mb-6">
              {[
    { icon: Truck, label: "Free Delivery", desc: "Orders 3K+" },
    { icon: RotateCcw, label: "7-Day Returns", desc: "Hassle free" },
    { icon: Shield, label: "Secure Pay", desc: "100% safe" }
  ].map((f) => <div key={f.label} className="text-center">
                  <div className="w-10 h-10 bg-[#fdf6ec] rounded-full flex items-center justify-center mx-auto mb-2">
                    <f.icon size={18} className="text-[#C9A96E]" />
                  </div>
                  <p className="text-xs font-bold text-[#1a1a2e]">{f.label}</p>
                  <p className="text-xs text-gray-500">{f.desc}</p>
                </div>)}
            </div>

            {
    /* Product Details Tabs */
  }
            <div className="border-t border-gray-100 pt-6">
              <div className="flex gap-6 border-b border-gray-100 mb-5">
                {["description", "details", "reviews"].map((tab) => <button
    key={tab}
    onClick={() => setActiveTab(tab)}
    className={`pb-3 text-sm font-semibold capitalize transition-all border-b-2 -mb-px ${activeTab === tab ? "border-[#C9A96E] text-[#1a1a2e]" : "border-transparent text-gray-500 hover:text-gray-700"}`}
  >
                    {tab}
                  </button>)}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
    key={activeTab}
    initial={{ opacity: 0, y: 5 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.2 }}
  >
                  {activeTab === "description" && <p className="text-sm text-gray-600 leading-relaxed">
                      {product.description}
                    </p>}
                  {activeTab === "details" && <ul className="space-y-2">
                      {product.details.map((detail, i) => <li
    key={i}
    className="flex items-center gap-2 text-sm text-gray-600"
  >
                          <Check size={14} className="text-[#C9A96E] flex-shrink-0" />
                          {detail}
                        </li>)}
                    </ul>}
                  {activeTab === "reviews" && <div>
                      <div className="flex items-center gap-4 mb-4">
                        <div className="text-5xl font-black text-[#1a1a2e]">
                          {product.rating}
                        </div>
                        <div>
                          <div className="flex gap-0.5 mb-1">
                            {Array.from({ length: 5 }).map((_, i) => <Star
    key={i}
    size={16}
    className={i < Math.floor(product.rating) ? "text-[#C9A96E] fill-[#C9A96E]" : "text-gray-300"}
  />)}
                          </div>
                          <p className="text-xs text-gray-500">
                            Based on {product.reviews} reviews
                          </p>
                        </div>
                      </div>
                      <p className="text-sm text-gray-500">
                        Reviews are loaded from verified purchases only.
                      </p>
                    </div>}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {
    /* Related Products */
  }
        {relatedProducts.length > 0 && <section className="mt-20">
            <div className="mb-8">
              <p className="text-[#C9A96E] text-xs font-bold tracking-[0.4em] uppercase mb-2">
                You May Also Like
              </p>
              <h2 className="text-2xl font-black text-[#1a1a2e]">
                Related Products
              </h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
              {relatedProducts.map((p, idx) => <ProductCard key={p.id} product={p} index={idx} />)}
            </div>
          </section>}
      </div>
    </div>;
};
export {
  ProductDetailPage
};
