import React, { useState } from "react";
import { Link } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  Tag,
  X,
  ShoppingCart
} from "lucide-react";
import { useCart } from "../context/CartContext";
import { ProductCard } from "../components/product/ProductCard";
import { products } from "../data/products";
const CartPage = () => {
  const { state, removeFromCart, updateQuantity, cartTotal } = useCart();
  const { items } = state;
  const [coupon, setCoupon] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState("");
  const [couponLoading, setCouponLoading] = useState(false);
  const COUPONS = {
    ELITE10: 10,
    SAVE20: 20,
    FIRST15: 15
  };
  const discount = appliedCoupon ? COUPONS[appliedCoupon] : 0;
  const shipping = cartTotal >= 3e3 ? 0 : 199;
  const discountAmount = Math.round(cartTotal * discount / 100);
  const total = cartTotal - discountAmount + shipping;
  const handleApplyCoupon = async () => {
    if (!coupon.trim()) return;
    setCouponLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setCouponLoading(false);
    const upper = coupon.toUpperCase();
    if (COUPONS[upper]) {
      setAppliedCoupon(upper);
      setCouponError("");
    } else {
      setCouponError("Invalid coupon code. Try ELITE10, SAVE20, or FIRST15");
    }
  };
  const suggestions = products.filter((p) => !items.some((i) => i.product.id === p.id)).slice(0, 4);
  React.useEffect(() => {
    document.title = "My Shopping Bag — Elite Club Signature";
  }, []);
  if (items.length === 0) {
    return <div className="min-h-screen bg-gray-50 flex items-center justify-center py-20">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingCart size={40} className="text-gray-400" />
          </div>
          <h2 className="text-2xl font-black text-[#1a1a2e] mb-3">
            Your bag is empty
          </h2>
          <p className="text-gray-500 text-sm mb-8">
            Looks like you haven't added anything to your bag yet. Start
            exploring our amazing collections!
          </p>
          <Link
      to="/category/women"
      className="inline-flex items-center gap-2 bg-[#1a1a2e] text-white px-8 py-4 rounded-full font-bold text-sm uppercase tracking-wider hover:bg-[#C9A96E] transition-colors"
    >
            Start Shopping
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>;
  }
  return <div className="min-h-screen bg-gray-50">
      {
    /* Header */
  }
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
            <Link to="/" className="hover:text-[#C9A96E]">Home</Link>
            <span>/</span>
            <span className="text-[#1a1a2e] font-medium">Shopping Bag</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-[#1a1a2e]">
            Shopping Bag
            <span className="text-[#C9A96E] ml-2">({items.length} {items.length === 1 ? "item" : "items"})</span>
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {
    /* Cart Items */
  }
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence>
              {items.map((item) => <motion.div
    key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`}
    layout
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, x: -30 }}
    className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-100"
  >
                  <div className="flex gap-4 sm:gap-6">
                    <Link
    to={`/product/${item.product.id}`}
    className="w-24 sm:w-32 aspect-[3/4] rounded-xl overflow-hidden flex-shrink-0 bg-gray-100"
  >
                      <img
    src={item.product.images[0]}
    alt={item.product.name}
    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
  />
                    </Link>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-xs text-[#C9A96E] font-bold uppercase tracking-wider">
                            {item.product.subcategory}
                          </p>
                          <Link
    to={`/product/${item.product.id}`}
    className="font-bold text-[#1a1a2e] text-sm sm:text-base hover:text-[#C9A96E] transition-colors line-clamp-2"
  >
                            {item.product.name}
                          </Link>
                        </div>
                        <button
    onClick={() => removeFromCart(
      item.product.id,
      item.selectedSize,
      item.selectedColor
    )}
    className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors flex-shrink-0"
  >
                          <Trash2 size={16} />
                        </button>
                      </div>

                      <div className="flex flex-wrap gap-2 mt-2">
                        <span className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
                          Size: {item.selectedSize}
                        </span>
                        <span className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
                          Color: {item.selectedColor}
                        </span>
                        {item.product.discount && <span className="text-xs bg-red-100 text-red-600 px-3 py-1 rounded-full font-medium">
                            -{item.product.discount}% OFF
                          </span>}
                      </div>

                      <div className="flex items-center justify-between mt-4 flex-wrap gap-3">
                        <div className="flex items-center border-2 border-gray-200 rounded-xl overflow-hidden">
                          <button
    onClick={() => item.quantity > 1 ? updateQuantity(
      item.product.id,
      item.selectedSize,
      item.selectedColor,
      item.quantity - 1
    ) : removeFromCart(
      item.product.id,
      item.selectedSize,
      item.selectedColor
    )}
    className="p-2 hover:bg-gray-100 transition-colors"
  >
                            <Minus size={14} />
                          </button>
                          <span className="px-4 font-bold text-sm">
                            {item.quantity}
                          </span>
                          <button
    onClick={() => updateQuantity(
      item.product.id,
      item.selectedSize,
      item.selectedColor,
      item.quantity + 1
    )}
    className="p-2 hover:bg-gray-100 transition-colors"
  >
                            <Plus size={14} />
                          </button>
                        </div>

                        <div className="text-right">
                          <div className="font-black text-[#1a1a2e]">
                            PKR {(item.product.price * item.quantity).toLocaleString()}
                          </div>
                          {item.product.originalPrice && <div className="text-xs text-gray-400 line-through">
                              PKR{" "}
                              {(item.product.originalPrice * item.quantity).toLocaleString()}
                            </div>}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>)}
            </AnimatePresence>

            {
    /* Continue Shopping */
  }
            <Link
    to="/category/women"
    className="flex items-center gap-2 text-[#C9A96E] font-semibold text-sm hover:underline mt-4"
  >
              ← Continue Shopping
            </Link>
          </div>

          {
    /* Order Summary */
  }
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-24">
              <h3 className="font-black text-[#1a1a2e] text-lg mb-6">
                Order Summary
              </h3>

              {
    /* Coupon */
  }
              <div className="mb-6">
                <label className="block text-xs font-bold text-[#1a1a2e] uppercase tracking-wider mb-2">
                  <Tag size={12} className="inline mr-1" />
                  Coupon Code
                </label>
                {appliedCoupon ? <div className="flex items-center justify-between bg-green-50 border border-green-200 rounded-xl px-4 py-3">
                    <span className="text-green-700 font-bold text-sm">
                      {appliedCoupon} ({discount}% OFF)
                    </span>
                    <button
    onClick={() => {
      setAppliedCoupon(null);
      setCoupon("");
    }}
    className="text-green-600 hover:text-green-800"
  >
                      <X size={15} />
                    </button>
                  </div> : <div className="flex gap-2">
                    <input
    type="text"
    value={coupon}
    onChange={(e) => setCoupon(e.target.value.toUpperCase())}
    placeholder="Enter code"
    className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#C9A96E] uppercase"
  />
                    <button
    onClick={handleApplyCoupon}
    disabled={couponLoading}
    className="bg-[#1a1a2e] text-white px-4 py-2.5 rounded-xl text-sm font-bold hover:bg-[#C9A96E] transition-colors disabled:opacity-70"
  >
                      {couponLoading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : "Apply"}
                    </button>
                  </div>}
                {couponError && <p className="text-red-500 text-xs mt-2">{couponError}</p>}
                <p className="text-xs text-gray-400 mt-2">
                  Try: ELITE10, SAVE20, FIRST15
                </p>
              </div>

              {
    /* Summary */
  }
              <div className="space-y-3 border-t border-gray-100 pt-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">
                    Subtotal ({items.reduce((a, i) => a + i.quantity, 0)} items)
                  </span>
                  <span className="font-medium">
                    PKR {cartTotal.toLocaleString()}
                  </span>
                </div>
                {discountAmount > 0 && <div className="flex justify-between text-sm">
                    <span className="text-green-600">
                      Coupon Discount ({discount}%)
                    </span>
                    <span className="text-green-600 font-medium">
                      -PKR {discountAmount.toLocaleString()}
                    </span>
                  </div>}
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Shipping</span>
                  <span
    className={`font-medium ${shipping === 0 ? "text-green-600" : "text-gray-700"}`}
  >
                    {shipping === 0 ? "FREE" : `PKR ${shipping}`}
                  </span>
                </div>
                {shipping > 0 && <p className="text-xs text-amber-600 bg-amber-50 rounded-lg px-3 py-2">
                    Add PKR{" "}
                    {(3e3 - cartTotal).toLocaleString()} more for free
                    shipping!
                  </p>}
              </div>

              <div className="flex justify-between items-center border-t border-gray-200 pt-4 mt-4 mb-6">
                <span className="font-black text-[#1a1a2e] text-lg">Total</span>
                <span className="font-black text-[#1a1a2e] text-xl">
                  PKR {total.toLocaleString()}
                </span>
              </div>

              <Link
    to="/checkout"
    className="w-full bg-[#1a1a2e] text-white py-4 rounded-full font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#C9A96E] transition-colors"
  >
                <ShoppingBag size={16} />
                Proceed to Checkout
                <ArrowRight size={14} />
              </Link>

              <div className="mt-4 text-center text-xs text-gray-400">
                Secure checkout powered by SSL encryption
              </div>
            </div>
          </div>
        </div>

        {
    /* You May Also Like */
  }
        {suggestions.length > 0 && <section className="mt-16">
            <div className="mb-8">
              <p className="text-[#C9A96E] text-xs font-bold tracking-[0.4em] uppercase mb-2">
                Complete Your Look
              </p>
              <h2 className="text-2xl font-black text-[#1a1a2e]">
                You May Also Like
              </h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
              {suggestions.map((p, idx) => <ProductCard key={p.id} product={p} index={idx} />)}
            </div>
          </section>}
      </div>
    </div>;
};
export {
  CartPage
};
