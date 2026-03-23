"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Filter, Search, ShoppingBag, Star, X, Zap } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";

// Demo Products Data
const products = [
  {
    id: 1,
    name: "ChatGPT+",
    category: "AI & Content",
    price: 499,
    originalPrice: 1499,
    discount: "67% OFF",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=400&fit=crop",
    featured: true,
    inStock: true,
  },
  {
    id: 2,
    name: "Gemini",
    category: "AI & Content",
    price: 399,
    originalPrice: 1299,
    discount: "69% OFF",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1675557009875-436f7e0acd6e?w=400&h=400&fit=crop",
    featured: true,
    inStock: true,
  },
  {
    id: 3,
    name: "Perplexity",
    category: "AI & Content",
    price: 349,
    originalPrice: 1099,
    discount: "68% OFF",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1675252369719-dd67b6a0df0d?w=400&h=400&fit=crop",
    featured: false,
    inStock: true,
  },
  {
    id: 4,
    name: "CapCut Pro",
    category: "Video Editing",
    price: 299,
    originalPrice: 899,
    discount: "67% OFF",
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4d6cd?w=400&h=400&fit=crop",
    featured: false,
    inStock: true,
  },
  {
    id: 5,
    name: "Canva Pro",
    category: "Design",
    price: 399,
    originalPrice: 1199,
    discount: "67% OFF",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=400&fit=crop",
    featured: true,
    inStock: true,
  },
  {
    id: 6,
    name: "Adobe Creative Cloud",
    category: "Design",
    price: 999,
    originalPrice: 3499,
    discount: "71% OFF",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&h=400&fit=crop",
    featured: true,
    inStock: true,
  },
  {
    id: 7,
    name: "Semrush",
    category: "Marketing",
    price: 599,
    originalPrice: 1899,
    discount: "68% OFF",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=400&fit=crop",
    featured: false,
    inStock: true,
  },
  {
    id: 8,
    name: "YouTube Premium",
    category: "Entertainment",
    price: 249,
    originalPrice: 799,
    discount: "69% OFF",
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=400&h=400&fit=crop",
    featured: false,
    inStock: true,
  },
  {
    id: 9,
    name: "Veo-3",
    category: "AI Video",
    price: 449,
    originalPrice: 1399,
    discount: "68% OFF",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1536240476400-bc1b8f3c7a5a?w=400&h=400&fit=crop",
    featured: true,
    inStock: true,
  },
  {
    id: 10,
    name: "Grammarly Premium",
    category: "Writing",
    price: 299,
    originalPrice: 899,
    discount: "67% OFF",
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400&h=400&fit=crop",
    featured: false,
    inStock: true,
  },
  {
    id: 11,
    name: "Shopify",
    category: "E-commerce",
    price: 499,
    originalPrice: 1499,
    discount: "67% OFF",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1556742031-c6961e8560b0?w=400&h=400&fit=crop",
    featured: false,
    inStock: true,
  },
  {
    id: 12,
    name: "Midjourney",
    category: "AI & Content",
    price: 599,
    originalPrice: 1799,
    discount: "67% OFF",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&h=400&fit=crop",
    featured: true,
    inStock: true,
  },
  {
    id: 13,
    name: "Netflix Premium",
    category: "Entertainment",
    price: 299,
    originalPrice: 899,
    discount: "67% OFF",
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=400&h=400&fit=crop",
    featured: false,
    inStock: true,
  },
  {
    id: 14,
    name: "Figma Pro",
    category: "Design",
    price: 449,
    originalPrice: 1299,
    discount: "65% OFF",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=400&h=400&fit=crop",
    featured: false,
    inStock: true,
  },
  {
    id: 15,
    name: "Zoom Premium",
    category: "Productivity",
    price: 399,
    originalPrice: 1199,
    discount: "67% OFF",
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=400&h=400&fit=crop",
    featured: false,
    inStock: true,
  },
];

const categories = [
  "All",
  "AI & Content",
  "Design",
  "Video Editing",
  "Marketing",
  "Entertainment",
  "AI Video",
  "Writing",
  "E-commerce",
  "Productivity",
  "Development Tools",
  "Security & VPN",
  "Audio & Music",
  "Data & Analytics",
  "Photography",
];

export default function ProductsClient({ category }: { category: string }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);
  const [sortBy, setSortBy] = useState("featured");
  const [showFilters, setShowFilters] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState(() => {
    if (category) {
      // Map URL slug to display category name
      const categoryMap: { [key: string]: string } = {
        ai: "AI & Content",
        design: "Design",
        "video-editing": "Video Editing",
        marketing: "Marketing",
        entertainment: "Entertainment",
        "ai-video": "AI Video",
        writing: "Writing",
        ecommerce: "E-commerce",
        productivity: "Productivity",
        development: "Development Tools",
        security: "Security & VPN",
        audio: "Audio & Music",
        analytics: "Data & Analytics",
        photography: "Photography",
      };
      return categoryMap[category] || "All";
    }
    return "All";
  });
  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = products;

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter((product) =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    // Category filter
    if (selectedCategory !== "All") {
      filtered = filtered.filter(
        (product) => product.category === selectedCategory,
      );
    }

    // Price filter
    filtered = filtered.filter(
      (product) =>
        product.price >= priceRange[0] && product.price <= priceRange[1],
    );

    // Sort
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case "discount":
        filtered.sort((a, b) => {
          const discountA =
            ((a.originalPrice - a.price) / a.originalPrice) * 100;
          const discountB =
            ((b.originalPrice - b.price) / b.originalPrice) * 100;
          return discountB - discountA;
        });
        break;
      default:
        filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return filtered;
  }, [searchQuery, selectedCategory, priceRange, sortBy]);

  const handleWhatsApp = (productName: string, price: number) => {
    const message = `Hi! I'm interested in buying ${productName} - ₹${price}. Please share payment details.`;
    window.open(
      `https://wa.me/+8801794700226?text=${encodeURIComponent(message)}`,
      "_blank",
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
            All Products
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Discover premium tools at unbeatable prices
          </p>
        </div>

        {/* Search and Filter Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Filter Toggle Button (Mobile) */}
          <Button
            onClick={() => setShowFilters(!showFilters)}
            variant="outline"
            className="md:hidden flex items-center gap-2"
          >
            <Filter className="w-4 h-4" />
            Filters
            {selectedCategory !== "All" && (
              <span className="ml-1 w-2 h-2 bg-indigo-500 rounded-full" />
            )}
          </Button>

          {/* Sort Dropdown */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="featured">Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
            <option value="discount">Biggest Discount</option>
          </select>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Filters - Desktop */}
          <div
            className={`${showFilters ? "block" : "hidden"} md:block w-full md:w-72 flex-shrink-0`}
          >
            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 sticky top-24">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  Filters
                </h3>
                <button
                  onClick={() => setShowFilters(false)}
                  className="md:hidden text-gray-500 hover:text-gray-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Category Filter */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Categories
                </h4>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                        selectedCategory === category
                          ? "bg-indigo-500 text-white"
                          : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700"
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range Filter */}
              <div>
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Price Range
                </h4>
                <div className="flex items-center justify-between gap-4">
                  <input
                    type="number"
                    value={priceRange[0]}
                    onChange={(e) =>
                      setPriceRange([Number(e.target.value), priceRange[1]])
                    }
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white text-sm"
                    placeholder="Min"
                  />
                  <span className="text-gray-500">-</span>
                  <input
                    type="number"
                    value={priceRange[1]}
                    onChange={(e) =>
                      setPriceRange([priceRange[0], Number(e.target.value)])
                    }
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white text-sm"
                    placeholder="Max"
                  />
                </div>
              </div>

              {/* Clear Filters */}
              {(selectedCategory !== "All" ||
                priceRange[0] > 0 ||
                priceRange[1] < 1000) && (
                <button
                  onClick={() => {
                    setSelectedCategory("All");
                    setPriceRange([0, 1000]);
                  }}
                  className="mt-4 text-sm text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  Clear all filters
                </button>
              )}
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            {/* Results Count */}
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Showing {filteredProducts.length} of {products.length} products
              </p>
            </div>

            {/* Products Grid */}
            {filteredProducts.length === 0 ? (
              <div className="text-center py-12">
                <Zap className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  No products found
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Try adjusting your search or filters
                </p>
              </div>
            ) : (
              <div className=" relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    whileHover={{ y: -8 }}
                    className="group bg-white dark:bg-slate-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 dark:border-slate-700"
                  >
                    {/* Discount Badge */}
                    <div className="absolute top-3 left-3 z-10">
                      <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg">
                        {product.discount}
                      </div>
                    </div>

                    {/* Product Image */}
                    <div className="relative pt-8 pb-4 flex justify-center bg-gray-50 dark:bg-slate-700/50">
                      <div className="relative w-32 h-32 rounded-2xl overflow-hidden transform group-hover:scale-110 transition-transform duration-300">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                    </div>

                    {/* Product Info */}
                    <div className="p-5">
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                        {product.category}
                      </p>

                      {/* Rating */}
                      <div className="flex items-center gap-1 mb-3">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(product.rating)
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-gray-300 dark:text-gray-600"
                            }`}
                          />
                        ))}
                        <span className="text-xs text-gray-500 dark:text-gray-400 ml-1">
                          ({product.rating})
                        </span>
                      </div>

                      {/* Price */}
                      <div className="mb-4">
                        <span className="text-2xl font-bold text-gray-900 dark:text-white">
                          ₹{product.price}
                        </span>
                        <span className="text-sm text-gray-400 line-through ml-2">
                          ₹{product.originalPrice}
                        </span>
                        <span className="text-xs text-green-500 ml-2">
                          Save ₹{product.originalPrice - product.price}
                        </span>
                      </div>

                      {/* Buy Button */}
                      <Button
                        onClick={() =>
                          handleWhatsApp(product.name, product.price)
                        }
                        className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white shadow-md hover:shadow-xl transition-all duration-300"
                      >
                        <ShoppingBag className="w-4 h-4 mr-2" />
                        Buy on WhatsApp
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
