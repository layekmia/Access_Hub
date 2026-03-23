"use client";

import { motion } from "framer-motion";
import {
    AlertTriangle,
    CheckCircle,
    CreditCard,
    FileText,
    RefreshCw,
    Scale,
    Shield
} from "lucide-react";
import Link from "next/link";

export default function TermsPage() {
  const sections = [
    {
      icon: FileText,
      title: "Agreement to Terms",
      content: [
        "By accessing or using AccessHub, you agree to be bound by these Terms of Service.",
        "These terms apply to all users of the website and services.",
        "If you disagree with any part of the terms, you may not access our services."
      ]
    },
    {
      icon: CreditCard,
      title: "Purchases & Payments",
      content: [
        "All payments are processed securely through trusted payment gateways.",
        "Prices are subject to change without notice.",
        "We reserve the right to refuse or cancel orders at our discretion.",
        "You agree to provide accurate payment information."
      ]
    },
    {
      icon: RefreshCw,
      title: "Refund & Replacement Policy",
      content: [
        "Refunds available within 24 hours of purchase if account doesn't work.",
        "Replacement guaranteed for any non-functional accounts.",
        "No refunds for change of mind after account details are delivered.",
        "Contact support immediately for any issues."
      ]
    },
    {
      icon: Shield,
      title: "Account Usage",
      content: [
        "Accounts are for personal/commercial use as specified.",
        "Do not share account credentials with others.",
        "You are responsible for maintaining account security.",
        "We are not liable for misuse of accounts by third parties."
      ]
    },
    {
      icon: AlertTriangle,
      title: "Limitation of Liability",
      content: [
        "We provide tools 'as is' without warranties of any kind.",
        "Not liable for any indirect or consequential damages.",
        "Maximum liability limited to the amount paid for services.",
        "We do not guarantee uninterrupted or error-free service."
      ]
    },
    {
      icon: Scale,
      title: "Governing Law",
      content: [
        "These terms shall be governed by the laws of India.",
        "Any disputes shall be resolved in Mumbai courts.",
        "We reserve the right to modify these terms at any time.",
        "Continued use constitutes acceptance of modified terms."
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
            <Scale className="w-4 h-4 text-indigo-500" />
            <span className="text-sm font-medium text-indigo-600 dark:text-indigo-400">Terms & Conditions</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
          >
            <span className="text-gray-900 dark:text-white">Our </span>
            <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Terms of Service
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
              Welcome to AccessHub. By using our services, you agree to comply with and be bound by the 
              following terms and conditions. Please read them carefully before making any purchase.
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

          {/* Contact for Questions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-12 p-6 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-2xl text-center"
          >
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Have Questions About Terms?
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              If you have any questions about these Terms, please contact our support team
            </p>
            <Link href="/contact">
              <button className="inline-flex items-center gap-2 px-6 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-colors">
                Contact Support
              </button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}