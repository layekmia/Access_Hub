// components/ui/ProductLoader.tsx
"use client";

import { motion } from "framer-motion";

export const ProductLoader = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Skeleton */}
        <div className="mb-8">
          <div className="h-10 w-48 bg-gray-200 dark:bg-slate-700 rounded-lg animate-pulse mb-2"></div>
          <div className="h-5 w-72 bg-gray-200 dark:bg-slate-700 rounded-lg animate-pulse"></div>
        </div>

        {/* Search and Filter Bar Skeleton */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1 h-12 bg-gray-200 dark:bg-slate-700 rounded-xl animate-pulse"></div>
          <div className="w-40 h-12 bg-gray-200 dark:bg-slate-700 rounded-xl animate-pulse"></div>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Filters Skeleton */}
          <div className="hidden md:block w-72 flex-shrink-0">
            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 sticky top-24">
              <div className="h-6 w-20 bg-gray-200 dark:bg-slate-700 rounded-lg animate-pulse mb-4"></div>
              <div className="space-y-3 mb-6">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="h-10 bg-gray-200 dark:bg-slate-700 rounded-lg animate-pulse"></div>
                ))}
              </div>
              <div className="h-6 w-24 bg-gray-200 dark:bg-slate-700 rounded-lg animate-pulse mb-3"></div>
              <div className="flex gap-4">
                <div className="flex-1 h-10 bg-gray-200 dark:bg-slate-700 rounded-lg animate-pulse"></div>
                <div className="flex-1 h-10 bg-gray-200 dark:bg-slate-700 rounded-lg animate-pulse"></div>
              </div>
            </div>
          </div>

          {/* Products Grid Skeleton */}
          <div className="flex-1">
            <div className="mb-4 flex justify-end">
              <div className="h-5 w-32 bg-gray-200 dark:bg-slate-700 rounded-lg animate-pulse"></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-gray-100 dark:border-slate-700"
                >
                  {/* Image Skeleton */}
                  <div className="pt-8 pb-4 flex justify-center bg-gray-50 dark:bg-slate-700/50">
                    <div className="w-32 h-32 bg-gray-200 dark:bg-slate-700 rounded-2xl animate-pulse"></div>
                  </div>

                  {/* Content Skeleton */}
                  <div className="p-5">
                    <div className="h-5 w-32 bg-gray-200 dark:bg-slate-700 rounded-lg animate-pulse mb-2"></div>
                    <div className="h-3 w-24 bg-gray-200 dark:bg-slate-700 rounded-lg animate-pulse mb-3"></div>
                    
                    {/* Rating Skeleton */}
                    <div className="flex items-center gap-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <div key={i} className="w-4 h-4 bg-gray-200 dark:bg-slate-700 rounded-full animate-pulse"></div>
                      ))}
                    </div>

                    {/* Price Skeleton */}
                    <div className="flex items-center gap-2 mb-4">
                      <div className="h-7 w-20 bg-gray-200 dark:bg-slate-700 rounded-lg animate-pulse"></div>
                      <div className="h-5 w-16 bg-gray-200 dark:bg-slate-700 rounded-lg animate-pulse"></div>
                    </div>

                    {/* Button Skeleton */}
                    <div className="h-10 w-full bg-gray-200 dark:bg-slate-700 rounded-xl animate-pulse"></div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};