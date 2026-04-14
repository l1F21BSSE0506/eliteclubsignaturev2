const categories = [
  {
    id: "c001",
    name: "Women",
    slug: "women",
    image: "https://images.unsplash.com/photo-1764238385223-bb65063d9603?w=600&q=80",
    productCount: 248,
    description: "Explore our stunning women's collection",
    subcategories: ["Unstitched", "Stitched", "Bridal", "Casual", "Party Wear"]
  },
  {
    id: "c002",
    name: "Men",
    slug: "men",
    image: "https://images.unsplash.com/photo-1764698403474-de152b479d59?w=600&q=80",
    productCount: 124,
    description: "Modern styles for the modern man",
    subcategories: ["Kurta", "Shalwar Kameez", "Shirts", "Casual", "Formal"]
  },
  {
    id: "c003",
    name: "Kids",
    slug: "kids",
    image: "https://images.unsplash.com/photo-1556133168-a6cb2412e0c7?w=600&q=80",
    productCount: 86,
    description: "Adorable styles for your little ones",
    subcategories: ["Frocks", "Kurta Set", "Casual", "Party Wear", "School"]
  },
  {
    id: "c004",
    name: "Accessories",
    slug: "accessories",
    image: "https://images.unsplash.com/photo-1511556820780-d912e42b4980?w=600&q=80",
    productCount: 64,
    description: "Complete your look with our accessories",
    subcategories: ["Bags", "Jewelry", "Scarves", "Shoes", "Belts"]
  }
];
const heroSlides = [
  {
    id: 1,
    title: "Summer Lawn Collection 2025",
    subtitle: "Fresh Prints. Breathable Comfort.",
    description: "Discover our latest lawn collection with vibrant prints and premium quality fabric perfect for the summer season.",
    cta: "Shop Now",
    ctaLink: "/category/women",
    image: "https://images.unsplash.com/photo-1764238385223-bb65063d9603?w=1400&q=85",
    badge: "New Arrival",
    discount: "Up to 30% OFF"
  },
  {
    id: 2,
    title: "Eid Festive Collection",
    subtitle: "Celebrate in Style",
    description: "Make every moment of Eid special with our exclusive festive collection featuring handcrafted embroideries.",
    cta: "Explore Collection",
    ctaLink: "/category/women",
    image: "https://images.unsplash.com/photo-1708534419572-6e6614a53ca1?w=1400&q=85",
    badge: "Festive Season",
    discount: "Flat 25% OFF"
  },
  {
    id: 3,
    title: "Men's Premium Formals",
    subtitle: "Dress to Impress",
    description: "Explore our curated collection of premium formal wear for men, crafted with the finest fabrics.",
    cta: "Shop Men's",
    ctaLink: "/category/men",
    image: "https://images.unsplash.com/photo-1610892075063-00e6c0dc44c3?w=1400&q=85",
    badge: "Best Sellers",
    discount: "20% OFF"
  }
];
const testimonials = [
  {
    id: 1,
    name: "Ayesha Malik",
    location: "Lahore, Pakistan",
    avatar: "https://images.unsplash.com/photo-1687161131806-992fdf0deb42?w=100&q=80",
    rating: 5,
    review: "Absolutely love the quality of the fabric! The embroidery work is stunning and the stitching is perfect. Will definitely order again.",
    product: "Floral Embroidered 3-Piece Lawn Set"
  },
  {
    id: 2,
    name: "Sara Ahmed",
    location: "Karachi, Pakistan",
    avatar: "https://images.unsplash.com/photo-1666979287868-354d20716faf?w=100&q=80",
    rating: 5,
    review: "The chiffon maxi dress was exactly as shown in pictures. Fast delivery and beautifully packaged. Highly recommend!",
    product: "Ready-to-Wear Chiffon Maxi Dress"
  },
  {
    id: 3,
    name: "Fatima Khan",
    location: "Islamabad, Pakistan",
    avatar: "https://images.unsplash.com/photo-1764238385223-bb65063d9603?w=100&q=80",
    rating: 4,
    review: "Great shopping experience! The size chart is accurate and the fabric feels premium. Very satisfied with my purchase.",
    product: "Organza Party Wear Suit"
  }
];
export {
  categories,
  heroSlides,
  testimonials
};
