"use client";

import { motion } from "framer-motion";
import { 
  Search, 
  ShoppingBag, 
  CreditCard, 
  Zap,
  ArrowRight
} from "lucide-react";

const steps = [
  {
    id: 1,
    title: "Browse Products",
    description: "Explore our collection of 50+ premium tools. Find the perfect tool for your needs.",
    icon: Search,
    color: "from-blue-500 to-cyan-500",
    iconColor: "text-blue-500",
    bgColor: "bg-blue-500/10",
    delay: 0,
  },
  {
    id: 2,
    title: "Click Buy on WhatsApp",
    description: "Click the 'Buy on WhatsApp' button. You'll be redirected to our WhatsApp chat.",
    icon: ShoppingBag,
    color: "from-green-500 to-emerald-500",
    iconColor: "text-green-500",
    bgColor: "bg-green-500/10",
    delay: 0.1,
  },
  {
    id: 3,
    title: "Make Payment",
    description: "Share your details and make secure payment via UPI, Bank Transfer, or Card.",
    icon: CreditCard,
    color: "from-purple-500 to-pink-500",
    iconColor: "text-purple-500",
    bgColor: "bg-purple-500/10",
    delay: 0.2,
  },
  {
    id: 4,
    title: "Get Instant Access",
    description: "Receive account details within minutes. Start using your premium tools instantly!",
    icon: Zap,
    color: "from-orange-500 to-red-500",
    iconColor: "text-orange-500",
    bgColor: "bg-orange-500/10",
    delay: 0.3,
  },
];

export const HowItWorks = () => {
  return (
    <section className="py-20 bg-white dark:bg-slate-900">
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
              Simple Process
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            <span className="text-gray-900 dark:text-white">How </span>
            <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              It Works
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
          >
            Get started with your premium tools in just 4 simple steps. It&apos;s quick, easy, and secure.
          </motion.p>
        </div>

        {/* Steps Grid */}
        <div className="relative">
          {/* Connecting Line - Desktop Only */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 transform -translate-y-1/2" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: step.delay }}
                  whileHover={{ y: -8, transition: { duration: 0.2 } }}
                  className="relative group"
                >
                  <div className="text-center">
                    {/* Step Number Badge */}
                    <div className="relative mb-6">
                      {/* Icon Container - FIXED */}
                      <div className={`w-20 h-20 mx-auto rounded-2xl ${step.bgColor} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className={`w-10 h-10 ${step.iconColor}`} />
                      </div>
                      {/* Step Number */}
                      <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center font-bold text-sm shadow-lg">
                        {step.id}
                      </div>
                    </div>

                    {/* Step Title */}
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {step.title}
                    </h3>

                    {/* Step Description */}
                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                      {step.description}
                    </p>

                    {/* Arrow Indicator - Mobile */}
                    {index < steps.length - 1 && (
                      <div className="lg:hidden mt-4">
                        <ArrowRight className="w-6 h-6 text-gray-300 dark:text-gray-600 mx-auto rotate-90" />
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <button
            onClick={() => window.open("https://wa.me/1234567890", "_blank")}
            className="group inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            <ShoppingBag className="w-5 h-5" />
            <span>Start Your First Order Now</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};