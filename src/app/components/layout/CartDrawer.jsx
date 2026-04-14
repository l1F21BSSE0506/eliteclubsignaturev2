import { Link } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight } from "lucide-react";
import { useCart } from "../../context/CartContext";
const CartDrawer = () => {
  const { state, removeFromCart, updateQuantity, closeCart, cartTotal } = useCart();
  const { items, isCartOpen } = state;
  return <AnimatePresence>
      {isCartOpen && <>
          {
    /* Backdrop */
  }
          <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 bg-black/50 z-50"
    onClick={closeCart}
  />

          {
    /* Drawer */
  }
          <motion.div
    initial={{ x: "100%" }}
    animate={{ x: 0 }}
    exit={{ x: "100%" }}
    transition={{ type: "tween", duration: 0.3 }}
    className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white z-50 flex flex-col shadow-2xl"
  >
            {
    /* Header */
  }
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <ShoppingBag size={20} className="text-[#1a1a2e]" />
                <h2 className="font-bold text-[#1a1a2e] text-lg">
                  Shopping Bag
                </h2>
                {items.length > 0 && <span className="bg-[#1a1a2e] text-white text-xs rounded-full px-2 py-0.5 font-medium">
                    {items.length}
                  </span>}
              </div>
              <button
    onClick={closeCart}
    className="p-2 hover:bg-gray-100 rounded-full transition-colors"
  >
                <X size={20} />
              </button>
            </div>

            {
    /* Body */
  }
            <div className="flex-1 overflow-y-auto">
              {items.length === 0 ? <div className="flex flex-col items-center justify-center h-full py-16 px-6 text-center">
                  <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                    <ShoppingBag size={32} className="text-gray-400" />
                  </div>
                  <h3 className="font-semibold text-gray-800 text-lg mb-2">
                    Your bag is empty
                  </h3>
                  <p className="text-gray-500 text-sm mb-6">
                    Looks like you haven't added anything yet. Start exploring!
                  </p>
                  <button
    onClick={closeCart}
    className="bg-[#1a1a2e] text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-[#C9A96E] transition-colors"
  >
                    Continue Shopping
                  </button>
                </div> : <div className="divide-y divide-gray-100">
                  {items.map((item, idx) => <motion.div
    key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`}
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: idx * 0.05 }}
    className="flex gap-4 p-5"
  >
                      <div className="w-24 h-28 rounded-xl overflow-hidden flex-shrink-0 bg-gray-100">
                        <img
    src={item.product.images[0]}
    alt={item.product.name}
    className="w-full h-full object-cover"
  />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-semibold text-[#1a1a2e] leading-tight line-clamp-2">
                          {item.product.name}
                        </h4>
                        <div className="flex items-center gap-2 mt-1.5">
                          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                            {item.selectedSize}
                          </span>
                          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                            {item.selectedColor}
                          </span>
                        </div>
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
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
    className="p-1.5 hover:bg-gray-100 transition-colors"
  >
                              <Minus size={12} />
                            </button>
                            <span className="px-3 text-sm font-medium">
                              {item.quantity}
                            </span>
                            <button
    onClick={() => updateQuantity(
      item.product.id,
      item.selectedSize,
      item.selectedColor,
      item.quantity + 1
    )}
    className="p-1.5 hover:bg-gray-100 transition-colors"
  >
                              <Plus size={12} />
                            </button>
                          </div>
                          <span className="text-sm font-bold text-[#1a1a2e]">
                            PKR {(item.product.price * item.quantity).toLocaleString()}
                          </span>
                        </div>
                        <button
    onClick={() => removeFromCart(
      item.product.id,
      item.selectedSize,
      item.selectedColor
    )}
    className="mt-2 flex items-center gap-1 text-xs text-red-400 hover:text-red-600 transition-colors"
  >
                          <Trash2 size={11} />
                          Remove
                        </button>
                      </div>
                    </motion.div>)}
                </div>}
            </div>

            {
    /* Footer */
  }
            {items.length > 0 && <div className="border-t border-gray-100 p-5 space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-bold text-[#1a1a2e]">
                    PKR {cartTotal.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Shipping</span>
                  <span className="text-green-600 font-medium">
                    {cartTotal >= 3e3 ? "FREE" : "PKR 199"}
                  </span>
                </div>
                {cartTotal < 3e3 && <p className="text-xs text-amber-600 bg-amber-50 rounded-lg px-3 py-2">
                    Add PKR {(3e3 - cartTotal).toLocaleString()} more for free shipping!
                  </p>}
                <div className="flex items-center justify-between font-bold text-lg border-t border-gray-100 pt-3">
                  <span>Total</span>
                  <span className="text-[#1a1a2e]">
                    PKR {(cartTotal + (cartTotal >= 3e3 ? 0 : 199)).toLocaleString()}
                  </span>
                </div>
                <Link
    to="/checkout"
    onClick={closeCart}
    className="w-full bg-[#1a1a2e] text-white py-4 rounded-full flex items-center justify-center gap-2 font-semibold hover:bg-[#C9A96E] transition-colors text-sm"
  >
                  Proceed to Checkout
                  <ArrowRight size={16} />
                </Link>
                <Link
    to="/cart"
    onClick={closeCart}
    className="w-full border border-gray-200 text-gray-700 py-3 rounded-full flex items-center justify-center gap-2 font-medium hover:bg-gray-50 transition-colors text-sm"
  >
                  View Full Cart
                </Link>
              </div>}
          </motion.div>
        </>}
    </AnimatePresence>;
};
export {
  CartDrawer
};
