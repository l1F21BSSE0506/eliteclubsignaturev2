import { useState, useEffect, useMemo } from "react";
import { useParams, useSearchParams, Link } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import {
  SlidersHorizontal,
  X,
  ChevronDown,
  Grid3X3,
  LayoutList
} from "lucide-react";
import { ProductCard } from "../components/product/ProductCard";
import { ProductGridSkeleton } from "../components/product/ProductSkeleton";
import { products } from "../data/products";
import { categories } from "../data/categories";
const sortOptions = [
  { label: "Newest First", value: "new" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Best Rating", value: "rating" },
  { label: "Most Popular", value: "popular" }
];
const priceRanges = [
  { label: "Under PKR 2,000", min: 0, max: 2e3 },
  { label: "PKR 2,000 \u2013 5,000", min: 2e3, max: 5e3 },
  { label: "PKR 5,000 \u2013 10,000", min: 5e3, max: 1e4 },
  { label: "PKR 10,000+", min: 1e4, max: Infinity }
];
const ProductListingPage = () => {
  const { category } = useParams();
  const [searchParams] = useSearchParams();
  const rawSearchTerm = searchParams.get("q")?.trim() || "";
  const searchTerm = rawSearchTerm.toLowerCase();
  const selectedSubcategory = searchParams.get("sub")?.trim().toLowerCase() || "";
  const [sort, setSort] = useState("new");
  const [priceRange, setPriceRange] = useState(null);
  const [filterOpen, setFilterOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState("grid");
  const [selectedSizes, setSelectedSizes] = useState([]);
  const cat = categories.find((c) => c.slug === category);
  const title = searchTerm
    ? `Search results for "${rawSearchTerm}"`
    : category
      ? category.charAt(0).toUpperCase() + category.slice(1)
      : "All Products";

  useEffect(() => {
    document.title = `${title} Collection - Elite Club Signature`;
    setLoading(true);
    const timeoutId = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(timeoutId);
  }, [title]);

  const filtered = useMemo(() => {
    let list = [...products];

    if (searchTerm) {
      list = list.filter((product) => {
        const haystack = [
          product.name,
          product.category,
          product.subcategory,
          product.description,
          ...product.tags
        ].join(" ").toLowerCase();
        return haystack.includes(searchTerm);
      });
    } else if (category && !["sale", "new", "all"].includes(category)) {
      list = list.filter((product) => product.category === category);
    } else if (category === "sale") {
      list = list.filter((product) => product.discount && product.discount > 0);
    } else if (category === "new") {
      list = list.filter((product) => product.isNew);
    }

    if (selectedSubcategory) {
      const normalizedSubcategory = selectedSubcategory.replace(/-/g, " ");
      list = list.filter(
        (product) => product.subcategory.toLowerCase() === normalizedSubcategory
      );
    }

    if (priceRange) {
      list = list.filter(
        (product) => product.price >= priceRange.min && product.price <= priceRange.max
      );
    }

    if (selectedSizes.length > 0) {
      list = list.filter((product) =>
        selectedSizes.some((size) => product.sizes.includes(size))
      );
    }

    switch (sort) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list.sort((a, b) => b.rating - a.rating);
        break;
      case "popular":
        list.sort((a, b) => b.reviews - a.reviews);
        break;
      default:
        list = list.filter((product) => product.isNew).concat(
          list.filter((product) => !product.isNew)
        );
    }

    return list;
  }, [category, priceRange, searchTerm, selectedSizes, selectedSubcategory, sort]);

  const allSizes = Array.from(new Set(products.flatMap((product) => product.sizes))).sort();

  const toggleSize = (size) => {
    setSelectedSizes((previous) =>
      previous.includes(size)
        ? previous.filter((selectedSize) => selectedSize !== size)
        : [...previous, size]
    );
  };

  const clearFilters = () => {
    setPriceRange(null);
    setSelectedSizes([]);
  };

  const hasFilters = priceRange !== null || selectedSizes.length > 0;
  return <div className="min-h-screen bg-gray-50">
      {
    /* Breadcrumb */
  }
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <Link to="/" className="hover:text-[#C9A96E] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#1a1a2e] font-medium capitalize">
              {title}
            </span>
          </div>
        </div>
      </div>

      {
    /* Page Header */
  }
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
  >
            <h1 className="text-3xl sm:text-4xl font-black text-[#1a1a2e] capitalize">
              {searchTerm
                ? title
                : title === "New"
                  ? "New Arrivals"
                  : title === "Sale"
                    ? "Sale Items"
                    : `${title}'s Collection`}
            </h1>
              {cat && !searchTerm && <p className="text-gray-500 text-sm mt-2">{cat.description}</p>}
              {selectedSubcategory && <p className="text-gray-500 text-sm mt-2 capitalize">
                  Showing subcategory: {selectedSubcategory.replace(/-/g, " ")}
                </p>}
            <p className="text-[#C9A96E] text-sm font-medium mt-1">
              {loading ? "Loading..." : `${filtered.length} Products`}
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {
    /* Sidebar Filters - Desktop */
  }
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-[#1a1a2e]">Filters</h3>
                {hasFilters && <button
    onClick={clearFilters}
    className="text-xs text-red-500 hover:text-red-700 font-medium"
  >
                    Clear All
                  </button>}
              </div>

              {
    /* Price */
  }
              <div className="mb-6">
                <h4 className="text-sm font-bold text-[#1a1a2e] mb-3 uppercase tracking-wide">
                  Price Range
                </h4>
                <div className="space-y-2">
                  {priceRanges.map((range) => <label
    key={range.label}
    className="flex items-center gap-2.5 cursor-pointer group"
  >
                      <input
    type="radio"
    name="price"
    checked={priceRange?.min === range.min && priceRange?.max === range.max}
    onChange={() => setPriceRange({ min: range.min, max: range.max })}
    className="accent-[#C9A96E]"
  />
                      <span className="text-sm text-gray-600 group-hover:text-[#C9A96E] transition-colors">
                        {range.label}
                      </span>
                    </label>)}
                  {priceRange && <button
    onClick={() => setPriceRange(null)}
    className="text-xs text-gray-400 hover:text-red-500 transition-colors mt-1"
  >
                      Clear price filter
                    </button>}
                </div>
              </div>

              {
    /* Sizes */
  }
              <div className="mb-6">
                <h4 className="text-sm font-bold text-[#1a1a2e] mb-3 uppercase tracking-wide">
                  Size
                </h4>
                <div className="flex flex-wrap gap-2">
                  {allSizes.map((size) => <button
    key={size}
    onClick={() => toggleSize(size)}
    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${selectedSizes.includes(size) ? "bg-[#1a1a2e] text-white border-[#1a1a2e]" : "bg-white text-gray-600 border-gray-200 hover:border-[#C9A96E]"}`}
  >
                      {size}
                    </button>)}
                </div>
              </div>

              {
    /* Category Subcategories */
  }
              {cat && <div>
                  <h4 className="text-sm font-bold text-[#1a1a2e] mb-3 uppercase tracking-wide">
                    Subcategory
                  </h4>
                  <div className="space-y-2">
                    {cat.subcategories.map((sub) => <Link
    key={sub}
    to={`/category/${cat.slug}?sub=${sub.toLowerCase().replace(/\s+/g, "-")}`}
    className="block text-sm text-gray-600 hover:text-[#C9A96E] transition-colors py-0.5"
  >
                        {sub}
                      </Link>)}
                  </div>
                </div>}
            </div>
          </aside>

          {
    /* Main Content */
  }
          <div className="flex-1">
            {
    /* Toolbar */
  }
            <div className="flex items-center justify-between mb-6 gap-4 flex-wrap">
              {
    /* Mobile Filter Button */
  }
              <button
    onClick={() => setFilterOpen(true)}
    className="lg:hidden flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-medium text-gray-700 hover:border-[#C9A96E] transition-colors"
  >
                <SlidersHorizontal size={16} />
                Filters
                {hasFilters && <span className="bg-[#C9A96E] text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                    !
                  </span>}
              </button>

              <div className="flex items-center gap-3 ml-auto">
                {
    /* View Toggle */
  }
                <div className="hidden sm:flex items-center gap-1 bg-white border border-gray-200 rounded-xl p-1">
                  <button
    onClick={() => setViewMode("grid")}
    className={`p-1.5 rounded-lg transition-colors ${viewMode === "grid" ? "bg-[#1a1a2e] text-white" : "text-gray-500 hover:text-gray-700"}`}
  >
                    <Grid3X3 size={15} />
                  </button>
                  <button
    onClick={() => setViewMode("list")}
    className={`p-1.5 rounded-lg transition-colors ${viewMode === "list" ? "bg-[#1a1a2e] text-white" : "text-gray-500 hover:text-gray-700"}`}
  >
                    <LayoutList size={15} />
                  </button>
                </div>

                {
    /* Sort */
  }
                <div className="relative">
                  <select
    value={sort}
    onChange={(e) => setSort(e.target.value)}
    className="appearance-none bg-white border border-gray-200 rounded-xl px-4 py-2.5 pr-8 text-sm font-medium text-gray-700 cursor-pointer focus:outline-none focus:border-[#C9A96E]"
  >
                    {sortOptions.map((opt) => <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>)}
                  </select>
                  <ChevronDown
    size={14}
    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
  />
                </div>
              </div>
            </div>

            {
    /* Active Filters */
  }
            {hasFilters && <div className="flex items-center gap-2 mb-4 flex-wrap">
                <span className="text-xs text-gray-500">Active filters:</span>
                {priceRange && <span className="flex items-center gap-1 bg-[#C9A96E]/15 text-[#C9A96E] text-xs px-3 py-1 rounded-full font-medium">
                    {priceRanges.find(
    (r) => r.min === priceRange.min && r.max === priceRange.max
  )?.label}
                    <button onClick={() => setPriceRange(null)}>
                      <X size={11} />
                    </button>
                  </span>}
                {selectedSizes.map((size) => <span
    key={size}
    className="flex items-center gap-1 bg-[#C9A96E]/15 text-[#C9A96E] text-xs px-3 py-1 rounded-full font-medium"
  >
                    Size: {size}
                    <button onClick={() => toggleSize(size)}>
                      <X size={11} />
                    </button>
                  </span>)}
              </div>}

            {
    /* Products */
  }
            {loading ? <ProductGridSkeleton count={8} /> : filtered.length === 0 ? <div className="text-center py-20">
                <p className="text-gray-400 text-lg font-medium mb-4">
                  No products found
                </p>
                <button
    onClick={clearFilters}
    className="text-[#C9A96E] font-semibold text-sm hover:underline"
  >
                  Clear filters
                </button>
              </div> : <motion.div
    layout
    className={`grid gap-4 sm:gap-6 ${viewMode === "grid" ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-3" : "grid-cols-1 sm:grid-cols-2"}`}
  >
                <AnimatePresence>
                  {filtered.map((product, idx) => <ProductCard
    key={product.id}
    product={product}
    index={idx}
  />)}
                </AnimatePresence>
              </motion.div>}
          </div>
        </div>
      </div>

      {
    /* Mobile Filter Drawer */
  }
      <AnimatePresence>
        {filterOpen && <>
            <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 bg-black/50 z-50 lg:hidden"
    onClick={() => setFilterOpen(false)}
  />
            <motion.div
    initial={{ y: "100%" }}
    animate={{ y: 0 }}
    exit={{ y: "100%" }}
    transition={{ type: "tween" }}
    className="fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl z-50 p-6 max-h-[85vh] overflow-y-auto"
  >
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-[#1a1a2e] text-lg">Filters</h3>
                <button onClick={() => setFilterOpen(false)}>
                  <X size={20} />
                </button>
              </div>

              <div className="mb-6">
                <h4 className="text-sm font-bold text-[#1a1a2e] mb-3">
                  Price Range
                </h4>
                <div className="space-y-3">
                  {priceRanges.map((range) => <label
    key={range.label}
    className="flex items-center gap-3 cursor-pointer"
  >
                      <input
    type="radio"
    name="price-mobile"
    checked={priceRange?.min === range.min && priceRange?.max === range.max}
    onChange={() => setPriceRange({ min: range.min, max: range.max })}
    className="accent-[#C9A96E]"
  />
                      <span className="text-sm text-gray-700">{range.label}</span>
                    </label>)}
                </div>
              </div>

              <div className="mb-6">
                <h4 className="text-sm font-bold text-[#1a1a2e] mb-3">Size</h4>
                <div className="flex flex-wrap gap-2">
                  {allSizes.map((size) => <button
    key={size}
    onClick={() => toggleSize(size)}
    className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${selectedSizes.includes(size) ? "bg-[#1a1a2e] text-white border-[#1a1a2e]" : "bg-white text-gray-700 border-gray-200"}`}
  >
                      {size}
                    </button>)}
                </div>
              </div>

              <div className="flex gap-3">
                <button
    onClick={clearFilters}
    className="flex-1 border border-gray-200 text-gray-700 py-3.5 rounded-full font-semibold text-sm"
  >
                  Clear All
                </button>
                <button
    onClick={() => setFilterOpen(false)}
    className="flex-1 bg-[#1a1a2e] text-white py-3.5 rounded-full font-semibold text-sm hover:bg-[#C9A96E] transition-colors"
  >
                  Apply Filters
                </button>
              </div>
            </motion.div>
          </>}
      </AnimatePresence>
    </div>;
};
export {
  ProductListingPage
};
