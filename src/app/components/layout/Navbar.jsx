import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  ShoppingBag,
  Heart,
  Menu,
  X,
  ChevronDown,
  User,
  Phone
} from "lucide-react";
import { useCart } from "../../context/CartContext";
import { categories } from "../../data/categories";
import { BrandLogo } from "../common/BrandLogo";
const navLinks = [
  { label: "Women", href: "/category/women", hasDropdown: true },
  { label: "Men", href: "/category/men", hasDropdown: true },
  { label: "Kids", href: "/category/kids", hasDropdown: true },
  { label: "Sale", href: "/category/sale", hasDropdown: false, badge: "Hot" },
  { label: "New Arrivals", href: "/category/new", hasDropdown: false }
];
const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeDropdown, setActiveDropdown] = useState(null);
  const { cartCount, state, toggleCart } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchOpen(false);
    }
  };
  return <>
      {
    /* Announcement Bar */
  }
      <div className="bg-[#1a1a2e] text-white text-center py-2 text-xs tracking-widest font-medium">
        <span className="hidden sm:inline">FREE SHIPPING ON ORDERS OVER PKR 3,000 | </span>
        <span>USE CODE: </span>
        <span className="text-[#C9A96E] font-bold">ELITE10</span>
        <span> FOR 10% OFF</span>
        <span className="hidden md:inline"> | COD AVAILABLE NATIONWIDE</span>
      </div>

      {
    /* Main Navbar */
  }
      <nav
    className={`sticky top-0 z-50 bg-white transition-all duration-300 ${scrolled ? "shadow-md" : "border-b border-gray-100"}`}
  >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {
    /* Mobile Menu Button */
  }
            <button
    className="lg:hidden p-2 text-gray-700 hover:text-[#C9A96E] transition-colors"
    onClick={() => setMobileOpen(!mobileOpen)}
    aria-label="Toggle menu"
  >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

            {
    /* Logo */
  }
            <Link
    to="/"
    className="flex-shrink-0"
    aria-label="Elite Club Signature"
  >
              <BrandLogo compact showRightMark={false} className="max-w-full" textClassName="tracking-[0.12em]" />
            </Link>

            {
    /* Desktop Nav Links */
  }
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => <div
    key={link.label}
    className="relative"
    onMouseEnter={() => link.hasDropdown && setActiveDropdown(link.label)}
    onMouseLeave={() => setActiveDropdown(null)}
  >
                  <Link
    to={link.href}
    className={`flex items-center gap-1 text-sm font-medium tracking-wide transition-colors hover:text-[#C9A96E] ${location.pathname === link.href ? "text-[#C9A96E]" : "text-[#1a1a2e]"}`}
  >
                    {link.label}
                    {link.badge && <span className="ml-1 bg-red-500 text-white text-[9px] px-1.5 py-0.5 rounded-full uppercase font-bold">
                        {link.badge}
                      </span>}
                    {link.hasDropdown && <ChevronDown size={14} className="text-gray-400" />}
                  </Link>

                  {
    /* Dropdown */
  }
                  <AnimatePresence>
                    {link.hasDropdown && activeDropdown === link.label && <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: 10 }}
    transition={{ duration: 0.15 }}
    className="absolute top-full left-0 mt-2 w-48 bg-white shadow-xl rounded-lg py-2 border border-gray-100 z-50"
  >
                        {categories.find(
    (c) => c.name.toLowerCase() === link.label.toLowerCase()
  )?.subcategories.map((sub) => <Link
    key={sub}
    to={`/category/${link.label.toLowerCase()}?sub=${sub.toLowerCase().replace(/\s+/g, "-")}`}
    className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#fdf6ec] hover:text-[#C9A96E] transition-colors"
  >
                              {sub}
                            </Link>)}
                      </motion.div>}
                  </AnimatePresence>
                </div>)}
            </div>

            {
    /* Right Icons */
  }
            <div className="flex items-center gap-2 sm:gap-4">
              {
    /* Search */
  }
              <button
    onClick={() => setSearchOpen(!searchOpen)}
    className="p-2 text-gray-700 hover:text-[#C9A96E] transition-colors"
    aria-label="Search"
  >
                <Search size={20} />
              </button>

              {
    /* Wishlist */
  }
              <Link
    to="/wishlist"
    className="hidden sm:flex p-2 text-gray-700 hover:text-[#C9A96E] transition-colors relative"
    aria-label="Wishlist"
  >
                <Heart size={20} />
                {state.wishlist.length > 0 && <span className="absolute -top-0.5 -right-0.5 bg-[#C9A96E] text-white text-[9px] rounded-full w-4 h-4 flex items-center justify-center font-bold">
                    {state.wishlist.length}
                  </span>}
              </Link>

              {
    /* Account */
  }
              <Link
    to="/account"
    className="hidden sm:flex p-2 text-gray-700 hover:text-[#C9A96E] transition-colors"
    aria-label="Account"
  >
                <User size={20} />
              </Link>

              {
    /* Cart */
  }
              <button
    onClick={toggleCart}
    className="relative p-2 text-gray-700 hover:text-[#C9A96E] transition-colors"
    aria-label="Cart"
  >
                <ShoppingBag size={20} />
                {cartCount > 0 && <motion.span
    initial={{ scale: 0 }}
    animate={{ scale: 1 }}
    className="absolute -top-0.5 -right-0.5 bg-[#1a1a2e] text-white text-[9px] rounded-full w-4 h-4 flex items-center justify-center font-bold"
  >
                    {cartCount}
                  </motion.span>}
              </button>
            </div>
          </div>
        </div>

        {
    /* Search Bar */
  }
        <AnimatePresence>
          {searchOpen && <motion.div
    initial={{ height: 0, opacity: 0 }}
    animate={{ height: "auto", opacity: 1 }}
    exit={{ height: 0, opacity: 0 }}
    transition={{ duration: 0.2 }}
    className="border-t border-gray-100 overflow-hidden"
  >
              <div className="max-w-2xl mx-auto px-4 py-4">
                <form onSubmit={handleSearch} className="relative">
                  <input
    autoFocus
    type="text"
    placeholder="Search for products, categories..."
    value={searchQuery}
    onChange={(e) => setSearchQuery(e.target.value)}
    className="w-full pl-4 pr-12 py-3 border border-gray-200 rounded-full text-sm focus:outline-none focus:border-[#C9A96E] bg-gray-50"
  />
                  <button
    type="submit"
    className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 bg-[#1a1a2e] text-white rounded-full hover:bg-[#C9A96E] transition-colors"
  >
                    <Search size={14} />
                  </button>
                </form>
              </div>
            </motion.div>}
        </AnimatePresence>
      </nav>

      {
    /* Mobile Menu */
  }
      <AnimatePresence>
        {mobileOpen && <>
            <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 bg-black/40 z-40 lg:hidden"
    onClick={() => setMobileOpen(false)}
  />
            <motion.div
    initial={{ x: "-100%" }}
    animate={{ x: 0 }}
    exit={{ x: "-100%" }}
    transition={{ type: "tween", duration: 0.3 }}
    className="fixed top-0 left-0 bottom-0 w-72 bg-white z-50 lg:hidden overflow-y-auto"
  >
              <div className="flex items-center justify-between p-4 border-b border-gray-100">
                <BrandLogo compact showRightMark={false} textClassName="tracking-[0.12em]" />
                <button onClick={() => setMobileOpen(false)}>
                  <X size={20} />
                </button>
              </div>
              <div className="py-4">
                {navLinks.map((link) => <div key={link.label}>
                    <Link
    to={link.href}
    className="flex items-center justify-between px-6 py-3 text-[#1a1a2e] font-medium hover:text-[#C9A96E] hover:bg-[#fdf6ec] transition-colors"
  >
                      <span>{link.label}</span>
                      {link.badge && <span className="bg-red-500 text-white text-[9px] px-2 py-0.5 rounded-full uppercase font-bold">
                          {link.badge}
                        </span>}
                    </Link>
                    {link.hasDropdown && <div className="bg-gray-50">
                        {categories.find(
    (c) => c.name.toLowerCase() === link.label.toLowerCase()
  )?.subcategories.map((sub) => <Link
    key={sub}
    to={`/category/${link.label.toLowerCase()}?sub=${sub.toLowerCase().replace(/\s+/g, "-")}`}
    className="block px-10 py-2 text-sm text-gray-600 hover:text-[#C9A96E] transition-colors"
  >
                              {sub}
                            </Link>)}
                      </div>}
                  </div>)}
              </div>
              <div className="border-t border-gray-100 px-6 py-4 space-y-3">
                <Link
    to="/wishlist"
    className="flex items-center gap-3 text-gray-700 hover:text-[#C9A96E] transition-colors py-2"
  >
                  <Heart size={18} />
                  <span className="text-sm">Wishlist ({state.wishlist.length})</span>
                </Link>
                <Link
    to="/account"
    className="flex items-center gap-3 text-gray-700 hover:text-[#C9A96E] transition-colors py-2"
  >
                  <User size={18} />
                  <span className="text-sm">My Account</span>
                </Link>
                <a
    href="tel:+923001234567"
    className="flex items-center gap-3 text-gray-700 hover:text-[#C9A96E] transition-colors py-2"
  >
                  <Phone size={18} />
                  <span className="text-sm">+92 300 1234567</span>
                </a>
              </div>
            </motion.div>
          </>}
      </AnimatePresence>
    </>;
};
export {
  Navbar
};
