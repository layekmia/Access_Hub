"use client";

import { motion } from "framer-motion";
import {
  CreditCard,
  Gift,
  Globe,
  HeadsetIcon,
  Lock,
  Shield,
  Users,
  Zap,
} from "lucide-react";

const features = [
  {
    id: 1,
    title: "Instant Delivery",
    description:
      "Get access to your tools within minutes after payment. No waiting, no delays.",
    icon: Zap,
    color: "from-yellow-500 to-orange-500",
    bgColor: "bg-yellow-500/10",
    delay: 0,
  },
  {
    id: 2,
    title: "24/7 WhatsApp Support",
    description:
      "Need help? Our support team is available round the clock via WhatsApp.",
    icon: HeadsetIcon,
    color: "from-green-500 to-emerald-500",
    bgColor: "bg-green-500/10",
    delay: 0.1,
  },
  {
    id: 3,
    title: "Best Price Guarantee",
    description:
      "We offer the lowest prices on premium tools. Found a better price? We'll match it.",
    icon: CreditCard,
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-500/10",
    delay: 0.2,
  },
  {
    id: 4,
    title: "Easy Replacement",
    description: "Facing issues? Get hassle-free replacement within 24 hours.",
    icon: Gift,
    color: "from-purple-500 to-pink-500",
    bgColor: "bg-purple-500/10",
    delay: 0.3,
  },
  {
    id: 5,
    title: "Secure Payments",
    description:
      "100% secure payment processing. Your data and transactions are protected.",
    icon: Lock,
    color: "from-indigo-500 to-purple-500",
    bgColor: "bg-indigo-500/10",
    delay: 0.4,
  },
  {
    id: 6,
    title: "Global Access",
    description:
      "Access your tools from anywhere in the world. No geographical restrictions.",
    icon: Globe,
    color: "from-teal-500 to-green-500",
    bgColor: "bg-teal-500/10",
    delay: 0.5,
  },
  {
    id: 7,
    title: "Verified Accounts",
    description:
      "All accounts are verified and ready to use. No setup required.",
    icon: Shield,
    color: "from-red-500 to-pink-500",
    bgColor: "bg-red-500/10",
    delay: 0.6,
  },
  {
    id: 8,
    title: "Trusted by 5000+",
    description:
      "Join thousands of satisfied customers who trust us for their tools.",
    icon: Users,
    color: "from-cyan-500 to-blue-500",
    bgColor: "bg-cyan-500/10",
    delay: 0.7,
  },
];

export const WhyChooseUs = () => {
  return (
    <section className="py-20 bg-gray-50 dark:bg-slate-900/50">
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
            <Shield className="w-4 h-4 text-indigo-500" />
            <span className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
              Why Choose Us
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            <span className="text-gray-900 dark:text-white">Why </span>
            <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              AccessHub
            </span>
            <span className="text-gray-900 dark:text-white">?</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
          >
            We&apos;re committed to providing the best experience for our
            customers. Here&apos;s why thousands trust us.
          </motion.p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: feature.delay }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="group relative bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-slate-700"
              >
                {/* Icon Container */}
                <div
                  className={`w-14 h-14 rounded-xl ${feature.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <div
                    className={`bg-gradient-to-br ${feature.color} bg-clip-text`}
                  >
                    <Icon className="w-7 h-7 text-gray-800 dark:text-white" />
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                  {feature.description}
                </p>

                {/* Decorative Line */}
                <div
                  className={`absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r ${feature.color} group-hover:w-full transition-all duration-300 rounded-full`}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-16 pt-8 border-t border-gray-200 dark:border-slate-800"
        >
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900 dark:text-white">
                5000+
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Happy Customers
              </p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900 dark:text-white">
                50+
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Premium Tools
              </p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900 dark:text-white">
                24/7
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Support Available
              </p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900 dark:text-white">
                99%
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Satisfaction Rate
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
