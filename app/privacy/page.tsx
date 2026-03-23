// app/privacy/page.tsx
"use client";

import { motion } from "framer-motion";
import { 
  Shield, 
  Eye, 
  Lock, 
  Cookie, 
  Mail, 
  Database,
  CheckCircle
} from "lucide-react";
import Link from "next/link";

export default function PrivacyPolicyPage() {
  const sections = [
    {
      icon: Shield,
      title: "Information We Collect",
      content: [
        "Personal information you provide (name, email, phone number)",
        "Payment information (processed securely through third-party providers)",
        "Communication data from WhatsApp and email interactions",
        "Usage data and analytics to improve our services"
      ]
    },
    {
      icon: Eye,
      title: "How We Use Your Information",
      content: [
        "To process your orders and deliver subscription accounts",
        "To communicate with you about your orders and support requests",
        "To improve our website and services",
        "To send promotional offers (you can opt out anytime)"
      ]
    },
    {
      icon: Lock,
      title: "Data Security",
      content: [
        "256-bit SSL encryption for all transactions",
        "Secure storage of customer data",
        "Regular security audits and updates",
        "No sharing of personal data with third parties without consent"
      ]
    },
    {
      icon: Cookie,
      title: "Cookies",
      content: [
        "We use cookies to enhance your browsing experience",
        "Essential cookies for website functionality",
        "Analytics cookies to understand user behavior",
        "You can disable cookies in your browser settings"
      ]
    },
    {
      icon: Mail,
      title: "Your Rights",
      content: [
        "Access your personal data",
        "Request correction of inaccurate data",
        "Request deletion of your data",
        "Opt out of marketing communications",
        "Withdraw consent at any time"
      ]
    },
    {
      icon: Database,
      title: "Data Retention",
      content: [
        "We retain data for as long as your account is active",
        "Order history kept for 3 years for tax purposes",
        "You can request data deletion at any time",
        "Chat logs retained for 6 months for support quality"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-pink-500/10 dark:from-indigo-500/5 dark:via-purple-500/5 dark:to-pink-500/5 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 dark:bg-indigo-500/20 border border-indigo-500/20 mb-6"
          >
            <Shield className="w-4 h-4 text-indigo-500" />
            <span className="text-sm font-medium text-indigo-600 dark:text-indigo-400">Privacy Policy</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
          >
            <span className="text-gray-900 dark:text-white">Your Privacy </span>
            <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Matters to Us
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto"
          >
            Last updated: January 1, 2024
          </motion.p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12 p-6 bg-gray-50 dark:bg-slate-800/50 rounded-2xl"
          >
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              At AccessHub, we take your privacy seriously. This policy describes how we collect, use, 
              and protect your personal information when you use our services. By using AccessHub, 
              you agree to the practices described in this policy.
            </p>
          </motion.div>

          {/* Sections */}
          <div className="space-y-8">
            {sections.map((section, index) => {
              const Icon = section.icon;
              return (
                <motion.div
                  key={section.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-gray-100 dark:border-slate-700"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-indigo-500" />
                    </div>
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                      {section.title}
                    </h2>
                  </div>
                  <ul className="space-y-3">
                    {section.content.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-600 dark:text-gray-300">{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>

          {/* Contact for Privacy Questions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-12 p-6 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-2xl text-center"
          >
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Questions About Privacy?
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              If you have any questions about this Privacy Policy, please contact us
            </p>
            <Link href="/contact">
              <button className="inline-flex items-center gap-2 px-6 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-colors">
                Contact Us
              </button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}