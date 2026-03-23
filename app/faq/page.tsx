"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
    ChevronDown,
    ChevronUp,
    CreditCard,
    HelpCircle,
    MessageCircle,
    RefreshCw,
    Search,
    Shield,
    ShoppingBag
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const faqCategories = [
  {
    id: "general",
    name: "General",
    icon: HelpCircle,
    questions: [
      {
        q: "What is AccessHub?",
        a: "AccessHub is a platform that provides premium tool subscriptions at affordable prices. We offer access to 50+ tools including ChatGPT+, Canva Pro, Adobe Creative Cloud, and more at up to 70% off."
      },
      {
        q: "Is AccessHub legal?",
        a: "Yes, AccessHub operates within legal frameworks. We provide legitimate access to tools through authorized channels and partnerships."
      },
      {
        q: "Who can use AccessHub?",
        a: "Anyone looking for premium tools at affordable prices can use AccessHub. We serve individuals, freelancers, students, and businesses."
      }
    ]
  },
  {
    id: "orders",
    name: "Orders & Delivery",
    icon: ShoppingBag,
    questions: [
      {
        q: "How long does delivery take?",
        a: "Delivery is instant! You'll receive account details within minutes after payment confirmation. In rare cases, it may take up to 15-30 minutes."
      },
      {
        q: "How will I receive my account?",
        a: "Account details are sent via WhatsApp and email. You'll receive login credentials and instructions immediately after purchase."
      },
      {
        q: "Can I track my order?",
        a: "Yes, you'll receive updates via WhatsApp. Our support team will keep you informed throughout the delivery process."
      }
    ]
  },
  {
    id: "payment",
    name: "Payment",
    icon: CreditCard,
    questions: [
      {
        q: "What payment methods do you accept?",
        a: "We accept UPI (Google Pay, PhonePe, Paytm), Bank Transfer, Credit/Debit Cards, and Cryptocurrency."
      },
      {
        q: "Is payment secure?",
        a: "Absolutely! All payments are processed through secure payment gateways with 256-bit SSL encryption."
      },
      {
        q: "Do you offer refunds?",
        a: "Yes, we offer refunds within 24 hours if the account doesn't work as promised. No refunds for change of mind after delivery."
      }
    ]
  },
  {
    id: "support",
    name: "Support",
    icon: MessageCircle,
    questions: [
      {
        q: "How can I contact support?",
        a: "You can reach us via WhatsApp (+1234567890), email (support@accesshub.com), or through our contact form. We respond within minutes."
      },
      {
        q: "Is support available 24/7?",
        a: "Yes! Our WhatsApp support is available 24/7 for urgent queries. Email responses within 2-4 hours during business hours."
      },
      {
        q: "What if my account stops working?",
        a: "Contact us immediately on WhatsApp. We provide free replacement within 24 hours for any non-functional accounts."
      }
    ]
  },
  {
    id: "accounts",
    name: "Accounts",
    icon: Shield,
    questions: [
      {
        q: "Are accounts shared or personal?",
        a: "We offer both personal and shared accounts. Personal accounts are dedicated to you, while shared accounts are shared with other users."
      },
      {
        q: "Can I change account password?",
        a: "For security reasons, please do not change passwords. Contact support if you need any account modifications."
      },
      {
        q: "What if I lose access?",
        a: "Contact our support team immediately. We'll help you recover access or provide a replacement."
      }
    ]
  },
  {
    id: "policy",
    name: "Policies",
    icon: RefreshCw,
    questions: [
      {
        q: "What is your refund policy?",
        a: "We offer full refunds within 24 hours if the account doesn't work. After 24 hours, refunds are evaluated on a case-by-case basis."
      },
      {
        q: "Do you offer replacements?",
        a: "Yes, we offer free replacement for any non-functional accounts. Just contact us with proof of issue."
      },
      {
        q: "How long is warranty?",
        a: "We provide a 30-day warranty on all accounts. If any issues arise within 30 days, we'll replace or refund."
      }
    ]
  }
];

export default function FAQPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("general");
  const [openQuestions, setOpenQuestions] = useState<Set<string>>(new Set());

  const toggleQuestion = (categoryId: string, questionIndex: number) => {
    const key = `${categoryId}-${questionIndex}`;
    const newOpen = new Set(openQuestions);
    if (newOpen.has(key)) {
      newOpen.delete(key);
    } else {
      newOpen.add(key);
    }
    setOpenQuestions(newOpen);
  };

  const filteredQuestions = faqCategories.map(category => ({
    ...category,
    questions: category.questions.filter(q =>
      q.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.a.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(category => category.questions.length > 0);

  const activeCategoryData = faqCategories.find(c => c.id === activeCategory);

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
            <HelpCircle className="w-4 h-4 text-indigo-500" />
            <span className="text-sm font-medium text-indigo-600 dark:text-indigo-400">FAQ</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
          >
            <span className="text-gray-900 dark:text-white">Frequently Asked </span>
            <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Questions
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8"
          >
            Find answers to common questions about our services, orders, and policies
          </motion.p>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="max-w-2xl mx-auto relative"
          >
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search questions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </motion.div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {searchQuery ? (
            // Search Results
            <div className="space-y-8">
              {filteredQuestions.map((category) => (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                    {category.name}
                  </h2>
                  <div className="space-y-3">
                    {category.questions.map((question, idx) => {
                      const key = `${category.id}-${idx}`;
                      const isOpen = openQuestions.has(key);
                      return (
                        <div
                          key={idx}
                          className="bg-white dark:bg-slate-800 rounded-xl border border-gray-100 dark:border-slate-700 overflow-hidden"
                        >
                          <button
                            onClick={() => toggleQuestion(category.id, idx)}
                            className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors"
                          >
                            <span className="font-medium text-gray-900 dark:text-white">
                              {question.q}
                            </span>
                            {isOpen ? (
                              <ChevronUp className="w-5 h-5 text-gray-500" />
                            ) : (
                              <ChevronDown className="w-5 h-5 text-gray-500" />
                            )}
                          </button>
                          {isOpen && (
                            <div className="px-6 pb-4">
                              <p className="text-gray-600 dark:text-gray-400">
                                {question.a}
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              ))}
              {filteredQuestions.length === 0 && (
                <div className="text-center py-12">
                  <HelpCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    No questions found
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Try searching with different keywords or contact support
                  </p>
                  <Link href="/contact">
                    <Button className="mt-4">Contact Support</Button>
                  </Link>
                </div>
              )}
            </div>
          ) : (
            // Category Tabs & Questions
            <>
              {/* Category Tabs */}
              <div className="flex flex-wrap gap-2 mb-8 overflow-x-auto pb-2">
                {faqCategories.map((category) => {
                  const Icon = category.icon;
                  return (
                    <button
                      key={category.id}
                      onClick={() => setActiveCategory(category.id)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                        activeCategory === category.id
                          ? "bg-indigo-500 text-white shadow-md"
                          : "bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="text-sm font-medium">{category.name}</span>
                    </button>
                  );
                })}
              </div>

              {/* Questions Accordion */}
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-3"
              >
                {activeCategoryData?.questions.map((question, idx) => {
                  const key = `${activeCategory}-${idx}`;
                  const isOpen = openQuestions.has(key);
                  return (
                    <div
                      key={idx}
                      className="bg-white dark:bg-slate-800 rounded-xl border border-gray-100 dark:border-slate-700 overflow-hidden hover:shadow-md transition-shadow"
                    >
                      <button
                        onClick={() => toggleQuestion(activeCategory, idx)}
                        className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors"
                      >
                        <span className="font-medium text-gray-900 dark:text-white">
                          {question.q}
                        </span>
                        {isOpen ? (
                          <ChevronUp className="w-5 h-5 text-gray-500 flex-shrink-0" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-gray-500 flex-shrink-0" />
                        )}
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-4">
                          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                            {question.a}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </motion.div>
            </>
          )}

          {/* Still Have Questions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-16 p-8 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-2xl text-center"
          >
            <MessageCircle className="w-12 h-12 text-indigo-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Still Have Questions?
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Can't find the answer you're looking for? Our support team is here to help
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/contact">
                <Button className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700">
                  Contact Support
                </Button>
              </Link>
              <Button
                variant="outline"
                onClick={() => window.open("https://wa.me/1234567890", "_blank")}
                className="border-green-500 text-green-600 hover:bg-green-50 dark:hover:bg-green-500/10"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                WhatsApp Support
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}