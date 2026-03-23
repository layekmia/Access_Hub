"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Sparkles,
  Palette,
  Code,
  Tv,
  Briefcase,
  Shield,
  Video,
  ShoppingBag,
  PenTool,
  Music,
  Database,
  Camera,
} from "lucide-react";

const categories = [
  {
    id: 1,
    name: "AI & Content Tools",
    slug: "ai",
    icon: Sparkles,
    count: 12,
    description: "ChatGPT, Gemini, Midjourney & more",
    color: "from-purple-500 to-pink-500",
    bgColor: "bg-purple-500/10",
    gradient: "from-purple-600 to-pink-600",
  },
  {
    id: 2,
    name: "Design & Creative",
    slug: "design",
    icon: Palette,
    count: 15,
    description: "Canva, Figma, Adobe Creative Cloud",
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-500/10",
    gradient: "from-blue-600 to-cyan-600",
  },
  {
    id: 3,
    name: "Development Tools",
    slug: "development",
    icon: Code,
    count: 8,
    description: "GitHub, VS Code, Developer tools",
    color: "from-green-500 to-emerald-500",
    bgColor: "bg-green-500/10",
    gradient: "from-green-600 to-emerald-600",
  },
  {
    id: 4,
    name: "Streaming & Entertainment",
    slug: "streaming",
    icon: Tv,
    count: 6,
    description: "Netflix, Prime, YouTube Premium",
    color: "from-red-500 to-orange-500",
    bgColor: "bg-red-500/10",
    gradient: "from-red-600 to-orange-600",
  },
  {
    id: 5,
    name: "Productivity",
    slug: "productivity",
    icon: Briefcase,
    count: 10,
    description: "Grammarly, Quillbot, Zoom Premium",
    color: "from-yellow-500 to-amber-500",
    bgColor: "bg-yellow-500/10",
    gradient: "from-yellow-600 to-amber-600",
  },
  {
    id: 6,
    name: "Security & VPN",
    slug: "security",
    icon: Shield,
    count: 5,
    description: "VPN Services, Secure Access",
    color: "from-indigo-500 to-purple-500",
    bgColor: "bg-indigo-500/10",
    gradient: "from-indigo-600 to-purple-600",
  },
  {
    id: 7,
    name: "Video Editing",
    slug: "video-editing",
    icon: Video,
    count: 7,
    description: "CapCut, Premiere Pro, After Effects",
    color: "from-orange-500 to-red-500",
    bgColor: "bg-orange-500/10",
    gradient: "from-orange-600 to-red-600",
  },
  {
    id: 8,
    name: "E-commerce",
    slug: "ecommerce",
    icon: ShoppingBag,
    count: 4,
    description: "Shopify, WooCommerce tools",
    color: "from-teal-500 to-green-500",
    bgColor: "bg-teal-500/10",
    gradient: "from-teal-600 to-green-600",
  },
  {
    id: 9,
    name: "Writing & Grammar",
    slug: "writing",
    icon: PenTool,
    count: 6,
    description: "Grammarly, Quillbot, Writing tools",
    color: "from-emerald-500 to-teal-500",
    bgColor: "bg-emerald-500/10",
    gradient: "from-emerald-600 to-teal-600",
  },
  {
    id: 10,
    name: "Audio & Music",
    slug: "audio",
    icon: Music,
    count: 5,
    description: "11 Labs, Audition, Audio tools",
    color: "from-pink-500 to-rose-500",
    bgColor: "bg-pink-500/10",
    gradient: "from-pink-600 to-rose-600",
  },
  {
    id: 11,
    name: "Data & Analytics",
    slug: "analytics",
    icon: Database,
    count: 6,
    description: "Semrush, Analytics tools",
    color: "from-cyan-500 to-blue-500",
    bgColor: "bg-cyan-500/10",
    gradient: "from-cyan-600 to-blue-600",
  },
  {
    id: 12,
    name: "Photography",
    slug: "photography",
    icon: Camera,
    count: 8,
    description: "Lightroom, Photoshop, Photography tools",
    color: "from-violet-500 to-purple-500",
    bgColor: "bg-violet-500/10",
    gradient: "from-violet-600 to-purple-600",
  },
];

export const CategoriesShowcase = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white dark:from-slate-900 dark:to-slate-900">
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
            <Sparkles className="w-4 h-4 text-indigo-500" />
            <span className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
              Browse by Category
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            <span className="text-gray-900 dark:text-white">Explore </span>
            <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Categories
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
          >
            Find the perfect tool for your needs. Browse through our curated
            categories.
          </motion.p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
              >
                <Link
                  href={`/products?category=${category.slug}`}
                  className="block group"
                >
                  <div className="relative bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-slate-700 overflow-hidden">
                    {/* Gradient Background on Hover */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
                    />

                    <div
                      className={`w-16 h-16 rounded-xl ${category.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon
                        className={`w-8 h-8 text-${category.color.split("-")[1]}-600 dark:text-${category.color.split("-")[1]}-400`}
                      />
                    </div>

                    {/* Category Info */}
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                      {category.description}
                    </p>

                    {/* Count Badge */}
                    <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gray-100 dark:bg-slate-700 text-xs font-medium text-gray-600 dark:text-gray-300">
                      <Sparkles className="w-3 h-3" />
                      <span>{category.count} tools</span>
                    </div>

                    {/* Decorative Arrow */}
                    <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                      <div
                        className={`w-8 h-8 rounded-full bg-gradient-to-br ${category.gradient} flex items-center justify-center`}
                      >
                        <svg
                          className="w-4 h-4 text-white"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-12"
        >
          <Link href="/products">
            <button className="group inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              <span>View All Products</span>
              <svg
                className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};
