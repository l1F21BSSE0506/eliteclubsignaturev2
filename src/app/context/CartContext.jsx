import { createContext, useContext, useEffect, useReducer } from "react";
const CART_STORAGE_KEY = "lama-retail-cart";
const WISHLIST_STORAGE_KEY = "lama-retail-wishlist";
const initialState = {
  items: [],
  wishlist: [],
  isCartOpen: false
};
function getStoredState() {
  if (typeof window === "undefined") {
    return initialState;
  }
  try {
    const storedItems = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]");
    const storedWishlist = JSON.parse(localStorage.getItem(WISHLIST_STORAGE_KEY) || "[]");
    return {
      ...initialState,
      items: Array.isArray(storedItems) ? storedItems : [],
      wishlist: Array.isArray(storedWishlist) ? storedWishlist : []
    };
  } catch {
    return initialState;
  }
}
const cartReducer = (state, action) => {
  switch (action.type) {
    case "ADD_TO_CART": {
      const existingIdx = state.items.findIndex(
        (item) => item.product.id === action.payload.product.id && item.selectedSize === action.payload.selectedSize && item.selectedColor === action.payload.selectedColor
      );
      if (existingIdx > -1) {
        const updatedItems = [...state.items];
        updatedItems[existingIdx] = {
          ...updatedItems[existingIdx],
          quantity: updatedItems[existingIdx].quantity + action.payload.quantity
        };
        return { ...state, items: updatedItems, isCartOpen: true };
      }
      return { ...state, items: [...state.items, action.payload], isCartOpen: true };
    }
    case "REMOVE_FROM_CART":
      return {
        ...state,
        items: state.items.filter(
          (item) => !(item.product.id === action.payload.productId && item.selectedSize === action.payload.size && item.selectedColor === action.payload.color)
        )
      };
    case "UPDATE_QUANTITY":
      return {
        ...state,
        items: state.items.map(
          (item) => item.product.id === action.payload.productId && item.selectedSize === action.payload.size && item.selectedColor === action.payload.color ? { ...item, quantity: action.payload.quantity } : item
        )
      };
    case "CLEAR_CART":
      return { ...state, items: [] };
    case "TOGGLE_CART":
      return { ...state, isCartOpen: !state.isCartOpen };
    case "OPEN_CART":
      return { ...state, isCartOpen: true };
    case "CLOSE_CART":
      return { ...state, isCartOpen: false };
    case "TOGGLE_WISHLIST": {
      const isInWishlist = state.wishlist.some((p) => p.id === action.payload.id);
      return {
        ...state,
        wishlist: isInWishlist ? state.wishlist.filter((p) => p.id !== action.payload.id) : [...state.wishlist, action.payload]
      };
    }
    default:
      return state;
  }
};
const CartContext = createContext(void 0);
const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState, getStoredState);
  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.items));
  }, [state.items]);
  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(state.wishlist));
  }, [state.wishlist]);
  const addToCart = (item) => dispatch({ type: "ADD_TO_CART", payload: item });
  const removeFromCart = (productId, size, color) => dispatch({ type: "REMOVE_FROM_CART", payload: { productId, size, color } });
  const updateQuantity = (productId, size, color, quantity) => dispatch({ type: "UPDATE_QUANTITY", payload: { productId, size, color, quantity } });
  const clearCart = () => dispatch({ type: "CLEAR_CART" });
  const toggleCart = () => dispatch({ type: "TOGGLE_CART" });
  const openCart = () => dispatch({ type: "OPEN_CART" });
  const closeCart = () => dispatch({ type: "CLOSE_CART" });
  const toggleWishlist = (product) => dispatch({ type: "TOGGLE_WISHLIST", payload: product });
  const isInWishlist = (productId) => state.wishlist.some((p) => p.id === productId);
  const cartCount = state.items.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = state.items.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );
  return <CartContext.Provider
    value={{
      state,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      toggleCart,
      openCart,
      closeCart,
      toggleWishlist,
      cartCount,
      cartTotal,
      isInWishlist
    }}
  >
      {children}
    </CartContext.Provider>;
};
const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};
export {
  CartProvider,
  useCart
};
