"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
    Briefcase,
    ChevronDown,
    Code,
    Palette,
    Shield,
    Sparkles,
    Tv,
    Zap,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";

// Categories with icons and descriptions
export const categories = [
  {
    name: "AI & Content Tools",
    href: "/products?category=ai",
    icon: Sparkles,
    description: "ChatGPT, Gemini, Midjourney & more",
    color: "from-purple-500 to-pink-500",
  },
  {
    name: "Design & Creative",
    href: "/products?category=design",
    icon: Palette,
    description: "Canva, Figma, Adobe Creative Cloud",
    color: "from-blue-500 to-cyan-500",
  },
  {
    name: "Development Tools",
    href: "/products?category=development",
    icon: Code,
    description: "GitHub, VS Code, Developer tools",
    color: "from-green-500 to-emerald-500",
  },
  {
    name: "Streaming & Entertainment",
    href: "/products?category=streaming",
    icon: Tv,
    description: "Netflix, Amazon Prime, YouTube Premium",
    color: "from-red-500 to-orange-500",
  },
  {
    name: "Productivity",
    href: "/products?category=productivity",
    icon: Briefcase,
    description: "Grammarly, Quillbot, Zoom Premium",
    color: "from-yellow-500 to-amber-500",
  },
  {
    name: "Security & VPN",
    href: "/products?category=security",
    icon: Shield,
    description: "VPN Services, Secure Access",
    color: "from-indigo-500 to-purple-500",
  },
];

interface CategoriesDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  onToggle: () => void;
}

export const CategoriesDropdown = ({
  isOpen,
  onClose,
  onToggle,
}: CategoriesDropdownProps) => {
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isOpen &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };

    // Close on escape key
    const handleEscape = (event: KeyboardEvent) => {
      if (isOpen && event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  return (
    <div className="">
      {/* Dropdown Trigger Button */}
      <button
        ref={buttonRef}
        onClick={onToggle}
        className="flex items-center gap-1 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors duration-200 group"
      >
        <span>Categories</span>
        <ChevronDown
          className={`w-4 h-4 transition-all duration-300 ${
            isOpen ? "rotate-180" : ""
          } group-hover:scale-110`}
        />
      </button>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={dropdownRef}
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute top-full right-5 mt-3 w-[500px] md:w-[600px] bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-slate-700 overflow-hidden z-50"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-gray-100 dark:border-slate-700 bg-gradient-to-r from-gray-50 to-white dark:from-slate-800 dark:to-slate-800/50">
              <h3 className="font-semibold text-gray-900 dark:text-white">
                Browse Categories
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                Choose from 50+ premium tools and subscriptions
              </p>
            </div>

            {/* Categories Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-1 p-3">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <Link
                    key={category.name}
                    href={category.href}
                    onClick={onClose}
                    className="group relative flex items-start gap-3 p-3 rounded-xl transition-all duration-200 hover:bg-gray-50 dark:hover:bg-slate-700/50 cursor-pointer"
                  >
                    {/* Icon with gradient */}
                    <div
                      className={`flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-200`}
                    >
                      <Icon className="w-5 h-5 text-white" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-200">
                          {category.name}
                        </h4>
                        <Zap className="w-3 h-3 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 line-clamp-1">
                        {category.description}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* Footer - View All */}
            <div className="px-5 py-3 border-t border-gray-100 dark:border-slate-700 bg-gray-50 dark:bg-slate-800/50">
              <Link
                href="/products"
                onClick={onClose}
                className="flex items-center justify-between text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors duration-200 group"
              >
                <span>View all products</span>
                <ChevronDown className="w-4 h-4 rotate-[-90deg] group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
