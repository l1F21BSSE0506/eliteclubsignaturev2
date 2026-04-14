const products = [
  {
    id: "p001",
    name: "Floral Embroidered 3-Piece Lawn Set",
    category: "women",
    subcategory: "unstitched",
    price: 4500,
    originalPrice: 6e3,
    discount: 25,
    images: [
      "https://images.unsplash.com/photo-1708534419572-6e6614a53ca1?w=600&q=80",
      "https://images.unsplash.com/photo-1522276280767-ce4a7715cf46?w=600&q=80"
    ],
    colors: ["Peach", "Mint Green", "Ivory"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    description: "Elevate your wardrobe with this stunning floral embroidered 3-piece lawn set. Perfect for summer gatherings and festive occasions.",
    details: [
      "100% Premium Lawn Fabric",
      "Embroidered front panel",
      "Printed dupatta included",
      "Machine washable",
      "Color-fast dyes"
    ],
    rating: 4.8,
    reviews: 124,
    inStock: true,
    isNew: true,
    isFeatured: true,
    tags: ["lawn", "summer", "3-piece", "embroidered"]
  },
  {
    id: "p002",
    name: "Classic Khaddar 2-Piece Winter Collection",
    category: "women",
    subcategory: "unstitched",
    price: 3200,
    originalPrice: 3800,
    discount: 16,
    images: [
      "https://images.unsplash.com/photo-1669194722837-06fbe316a1eb?w=600&q=80",
      "https://images.unsplash.com/photo-1610892075063-00e6c0dc44c3?w=600&q=80"
    ],
    colors: ["Navy Blue", "Burgundy", "Forest Green"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description: "Stay warm and stylish with our premium khaddar 2-piece winter collection. Rich colors and soft texture make it a must-have.",
    details: [
      "Pure Khaddar fabric",
      "Digitally printed design",
      "Soft and warm",
      "Available in multiple colors"
    ],
    rating: 4.6,
    reviews: 89,
    inStock: true,
    isFeatured: true,
    tags: ["khaddar", "winter", "2-piece"]
  },
  {
    id: "p003",
    name: "Ready-to-Wear Chiffon Maxi Dress",
    category: "women",
    subcategory: "stitched",
    price: 5800,
    originalPrice: 7200,
    discount: 19,
    images: [
      "https://images.unsplash.com/photo-1764238385223-bb65063d9603?w=600&q=80",
      "https://images.unsplash.com/photo-1666979287868-354d20716faf?w=600&q=80"
    ],
    colors: ["Rose Gold", "Emerald", "Black"],
    sizes: ["S", "M", "L", "XL"],
    description: "This elegant ready-to-wear chiffon maxi dress is perfect for weddings, parties, and special occasions.",
    details: [
      "Premium Chiffon fabric",
      "Hand-finished embellishments",
      "Fully lined",
      "Zipper closure",
      "Dry clean recommended"
    ],
    rating: 4.9,
    reviews: 203,
    inStock: true,
    isNew: true,
    isBestseller: true,
    tags: ["chiffon", "maxi", "party wear", "stitched"]
  },
  {
    id: "p004",
    name: "Men's Premium Cotton Kurta",
    category: "men",
    subcategory: "kurta",
    price: 2800,
    originalPrice: 3500,
    discount: 20,
    images: [
      "https://images.unsplash.com/photo-1764698403474-de152b479d59?w=600&q=80",
      "https://images.unsplash.com/photo-1610892075063-00e6c0dc44c3?w=600&q=80"
    ],
    colors: ["White", "Sky Blue", "Beige", "Olive"],
    sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
    description: "Our premium cotton kurta offers unmatched comfort and style. Perfect for daily wear and casual outings.",
    details: [
      "100% Pure Cotton",
      "Breathable fabric",
      "Regular fit",
      "Button placket",
      "Machine washable"
    ],
    rating: 4.7,
    reviews: 156,
    inStock: true,
    isBestseller: true,
    tags: ["cotton", "kurta", "casual", "men"]
  },
  {
    id: "p005",
    name: "Kids Colorful Cotton Frock",
    category: "kids",
    subcategory: "frocks",
    price: 1800,
    originalPrice: 2200,
    discount: 18,
    images: [
      "https://images.unsplash.com/photo-1556133168-a6cb2412e0c7?w=600&q=80",
      "https://images.unsplash.com/photo-1764238385223-bb65063d9603?w=600&q=80"
    ],
    colors: ["Pink", "Yellow", "Purple", "Orange"],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    description: "Adorable and comfortable cotton frock for your little ones. Bright colors and soft fabric for all-day comfort.",
    details: [
      "100% Soft Cotton",
      "Colorfast dyes (child-safe)",
      "Easy slip-on design",
      "Machine washable",
      "Breathable fabric"
    ],
    rating: 4.8,
    reviews: 67,
    inStock: true,
    isNew: true,
    tags: ["cotton", "kids", "frock", "colorful"]
  },
  {
    id: "p006",
    name: "Luxury Embroidered Bridal Lehnga",
    category: "women",
    subcategory: "bridal",
    price: 45e3,
    originalPrice: 55e3,
    discount: 18,
    images: [
      "https://images.unsplash.com/photo-1522276280767-ce4a7715cf46?w=600&q=80",
      "https://images.unsplash.com/photo-1764238385223-bb65063d9603?w=600&q=80"
    ],
    colors: ["Red", "Maroon", "Gold"],
    sizes: ["Custom", "S", "M", "L", "XL"],
    description: "An exquisite bridal lehnga with intricate embroidery and premium fabric. Make your special day unforgettable.",
    details: [
      "Handcrafted embroidery",
      "Premium raw silk fabric",
      "Stone work detailing",
      "Includes dupatta and blouse",
      "Custom sizing available"
    ],
    rating: 5,
    reviews: 34,
    inStock: true,
    isFeatured: true,
    tags: ["bridal", "lehnga", "wedding", "luxury"]
  },
  {
    id: "p007",
    name: "Printed Lawn Shirt (Single)",
    category: "women",
    subcategory: "unstitched",
    price: 1200,
    originalPrice: 1500,
    discount: 20,
    images: [
      "https://images.unsplash.com/photo-1669194722837-06fbe316a1eb?w=600&q=80",
      "https://images.unsplash.com/photo-1708534419572-6e6614a53ca1?w=600&q=80"
    ],
    colors: ["Coral", "Lavender", "Teal", "Mustard"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    description: "Fresh and vibrant printed lawn shirt for casual daily wear. Light, airy, and perfect for hot summers.",
    details: [
      "Premium lawn fabric",
      "Digital print",
      "Unstitched - 2.5 meters",
      "Colorfast"
    ],
    rating: 4.5,
    reviews: 211,
    inStock: true,
    isBestseller: true,
    tags: ["lawn", "printed", "shirt", "summer", "casual"]
  },
  {
    id: "p008",
    name: "Men's Shalwar Kameez Set",
    category: "men",
    subcategory: "shalwar-kameez",
    price: 3500,
    originalPrice: 4200,
    discount: 17,
    images: [
      "https://images.unsplash.com/photo-1764698403474-de152b479d59?w=600&q=80",
      "https://images.unsplash.com/photo-1511556820780-d912e42b4980?w=600&q=80"
    ],
    colors: ["Off-White", "Light Blue", "Grey"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "A classic men's shalwar kameez set crafted from premium fabric. Ideal for Eid, weddings, and formal occasions.",
    details: [
      "Premium cotton-silk blend",
      "Embroidered neckline",
      "Includes shalwar",
      "Comfortable regular fit"
    ],
    rating: 4.7,
    reviews: 98,
    inStock: true,
    tags: ["shalwar-kameez", "men", "formal", "eid"]
  },
  {
    id: "p009",
    name: "Velvet Embroidered Winter Coat",
    category: "women",
    subcategory: "outerwear",
    price: 8500,
    originalPrice: 11e3,
    discount: 23,
    images: [
      "https://images.unsplash.com/photo-1568907860157-0f603a7f4545?w=600&q=80",
      "https://images.unsplash.com/photo-1666979287868-354d20716faf?w=600&q=80"
    ],
    colors: ["Deep Purple", "Forest Green", "Midnight Blue"],
    sizes: ["S", "M", "L", "XL"],
    description: "Luxurious velvet winter coat with gorgeous embroidered detailing. Stay warm in ultimate style.",
    details: [
      "Premium velvet fabric",
      "Gold thread embroidery",
      "Fully lined interior",
      "Button & hook closure",
      "Dry clean only"
    ],
    rating: 4.9,
    reviews: 45,
    inStock: true,
    isNew: true,
    isFeatured: true,
    tags: ["velvet", "winter", "coat", "embroidered"]
  },
  {
    id: "p010",
    name: "Girls Printed Kurta Set",
    category: "kids",
    subcategory: "kurta-set",
    price: 2200,
    originalPrice: 2800,
    discount: 21,
    images: [
      "https://images.unsplash.com/photo-1556133168-a6cb2412e0c7?w=600&q=80",
      "https://images.unsplash.com/photo-1669194722837-06fbe316a1eb?w=600&q=80"
    ],
    colors: ["Pink", "Sky Blue", "Lemon Yellow"],
    sizes: ["3-4Y", "5-6Y", "7-8Y", "9-10Y"],
    description: "Charming printed kurta set for girls. Comfortable, stylish, and perfect for school and casual outings.",
    details: [
      "Soft cotton fabric",
      "Vibrant prints",
      "Includes pants",
      "Easy to wear"
    ],
    rating: 4.6,
    reviews: 52,
    inStock: true,
    tags: ["kids", "girls", "kurta", "printed"]
  },
  {
    id: "p011",
    name: "Organza Party Wear Suit",
    category: "women",
    subcategory: "stitched",
    price: 7200,
    originalPrice: 9e3,
    discount: 20,
    images: [
      "https://images.unsplash.com/photo-1764238385223-bb65063d9603?w=600&q=80",
      "https://images.unsplash.com/photo-1522276280767-ce4a7715cf46?w=600&q=80"
    ],
    colors: ["Powder Blue", "Blush Pink", "Ivory"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description: "Gorgeous organza party wear suit with delicate embellishments. Perfect for weddings and formal gatherings.",
    details: [
      "Premium organza fabric",
      "Sequin & pearl detailing",
      "Fully lined",
      "Ready to wear",
      "Dry clean recommended"
    ],
    rating: 4.8,
    reviews: 76,
    inStock: true,
    isFeatured: true,
    tags: ["organza", "party wear", "stitched", "embellished"]
  },
  {
    id: "p012",
    name: "Linen Casual Shirt Men",
    category: "men",
    subcategory: "shirts",
    price: 2200,
    originalPrice: 2800,
    discount: 21,
    images: [
      "https://images.unsplash.com/photo-1764698403474-de152b479d59?w=600&q=80",
      "https://images.unsplash.com/photo-1610892075063-00e6c0dc44c3?w=600&q=80"
    ],
    colors: ["Sand", "Slate Grey", "Olive Green", "White"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "Premium linen casual shirt for the modern man. Breathable, stylish, and perfect for summer days.",
    details: [
      "100% Pure linen",
      "Relaxed fit",
      "Button-down collar",
      "Machine washable"
    ],
    rating: 4.5,
    reviews: 134,
    inStock: true,
    isBestseller: true,
    tags: ["linen", "casual", "shirt", "men", "summer"]
  }
];
const getProductById = (id) => products.find((p) => p.id === id);
const getProductsByCategory = (category) => products.filter((p) => p.category === category);
const getFeaturedProducts = () => products.filter((p) => p.isFeatured);
const getBestsellerProducts = () => products.filter((p) => p.isBestseller);
const getNewArrivals = () => products.filter((p) => p.isNew);
export {
  getBestsellerProducts,
  getFeaturedProducts,
  getNewArrivals,
  getProductById,
  getProductsByCategory,
  products
};
