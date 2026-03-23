"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Star,
  Zap,
  Sparkles,
  ShoppingBag,
  TrendingUp,
} from "lucide-react";

// Your top featured products with Unsplash images
const featuredProducts = [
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
    color: "from-green-500 to-emerald-500",
    featured: true,
    tag: "Bestseller",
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
    color: "from-blue-500 to-cyan-500",
    featured: true,
    tag: "Popular",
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
    color: "from-purple-500 to-indigo-500",
    featured: true,
    tag: "New",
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
    color: "from-orange-500 to-red-500",
    featured: true,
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
    color: "from-blue-500 to-cyan-500",
    featured: true,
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
    color: "from-red-500 to-pink-500",
    featured: true,
    tag: "Premium",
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
    color: "from-yellow-500 to-orange-500",
    featured: true,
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
    color: "from-red-500 to-rose-500",
    featured: true,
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
    color: "from-purple-500 to-pink-500",
    featured: true,
    tag: "New",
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
    color: "from-green-500 to-teal-500",
    featured: true,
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
    color: "from-teal-500 to-green-500",
    featured: true,
  },
];

export const FeaturedProducts = () => {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const handleWhatsApp = (productName: string, price: number) => {
    const message = `Hi! I'm interested in buying ${productName} - ₹${price}. Please share payment details.`;
    window.open(
      `https://wa.me/+8801794700226?text=${encodeURIComponent(message)}`,
      "_blank",
    );
  };

  return (
    <section className="py-20 bg-gradient-to-b from-transparent to-gray-50/50 dark:to-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 dark:bg-indigo-500/20 border border-indigo-500/20 mb-4"
          >
            <Zap className="w-4 h-4 text-indigo-500" />
            <span className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
              Top Featured Products
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Most Popular
            </span>
            <span className="text-gray-900 dark:text-white"> Tools</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
          >
            Get instant access to premium tools at unbeatable prices. Save up to
            70% on annual subscriptions.
          </motion.p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {featuredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              onMouseEnter={() => setHoveredId(product.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="group relative bg-white dark:bg-slate-800/50 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 dark:border-slate-700"
            >
              {/* Discount Badge */}
              <div className="absolute top-3 left-3 z-10">
                <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg">
                  {product.discount}
                </div>
              </div>

              {/* Featured Badge */}
              {product.tag && (
                <div className="absolute top-3 right-3 z-10">
                  <div
                    className={`bg-gradient-to-r ${
                      product.tag === "Bestseller"
                        ? "from-yellow-500 to-orange-500"
                        : product.tag === "Popular"
                          ? "from-blue-500 to-cyan-500"
                          : product.tag === "New"
                            ? "from-green-500 to-emerald-500"
                            : "from-purple-500 to-pink-500"
                    } text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg flex items-center gap-1`}
                  >
                    {product.tag === "Bestseller" && (
                      <TrendingUp className="w-3 h-3" />
                    )}
                    {product.tag === "New" && <Sparkles className="w-3 h-3" />}
                    {product.tag}
                  </div>
                </div>
              )}

              {/* Product Image */}
              <div className="relative pt-8 pb-4 flex justify-center">
                <div className="relative w-32 h-32 rounded-2xl overflow-hidden shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                  <Image
                    unoptimized
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 128px) 100vw, 128px"
                  />
                  {/* Gradient Overlay */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${product.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`}
                  />
                </div>
              </div>

              {/* Product Info */}
              <div className="p-5 text-center">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {product.name}
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
                  {product.category}
                </p>

                {/* Rating */}
                <div className="flex items-center justify-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(product.rating)
                          ? "text-yellow-400 fill-yellow-400"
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
                  onClick={() => handleWhatsApp(product.name, product.price)}
                  className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white shadow-md hover:shadow-xl transition-all duration-300"
                >
                  <ShoppingBag className="w-4 h-4 mr-2" />
                  Buy on WhatsApp
                </Button>
              </div>

              {/* Hover Border Effect */}
              <div
                className={`absolute inset-0 border-2 border-indigo-500/0 rounded-2xl transition-all duration-300 pointer-events-none ${hoveredId === product.id ? "border-indigo-500/50" : ""}`}
              />
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-12"
        >
          <Link href="/products">
            <Button
              variant="outline"
              size="lg"
              className="border-2 border-indigo-500/30 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 hover:border-indigo-500 transition-all duration-300"
            >
              View All Products
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};
