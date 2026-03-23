"use client";

import Link from "next/link";
import { Logo } from "@/components/shared/Logo";
import {
  FaWhatsapp,
  FaInstagram,
  FaTelegram,
  FaYoutube,
  FaTwitter,
  FaFacebook,
} from "react-icons/fa";

export const Footer = () => {
  const socialLinks = [
    {
      name: "WhatsApp",
      icon: FaWhatsapp,
      href: "https://wa.me/1234567890",
      color: "hover:text-green-500",
    },
    {
      name: "Instagram",
      icon: FaInstagram,
      href: "https://instagram.com/accesshub",
      color: "hover:text-pink-500",
    },
    {
      name: "Telegram",
      icon: FaTelegram,
      href: "https://t.me/accesshub",
      color: "hover:text-blue-500",
    },
    {
      name: "YouTube",
      icon: FaYoutube,
      href: "https://youtube.com/@accesshub",
      color: "hover:text-red-500",
    },
    {
      name: "Twitter",
      icon: FaTwitter,
      href: "https://twitter.com/accesshub",
      color: "hover:text-blue-400",
    },
    {
      name: "Facebook",
      icon: FaFacebook,
      href: "https://facebook.com/accesshub",
      color: "hover:text-blue-600",
    },
  ];

  return (
    <footer className="bg-gray-50 dark:bg-slate-900 border-t border-gray-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Logo />
            <p className="mt-4 text-base text-gray-600 dark:text-gray-400">
              Premium tools and subscriptions at the best prices. Your one-stop
              shop for all digital tools.
            </p>
          </div>
          <div>
            <h3 className="text-gray-900 text-xl dark:text-white font-semibold mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/products"
                  className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white text-base transition-colors"
                >
                  Products
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white text-base transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white text-base transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-gray-900 text-xl dark:text-white font-semibold mb-4">
              Support
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/faq"
                  className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white text-base transition-colors"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white text-base transition-colors"
                >
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white text-base transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-gray-900 text-xl dark:text-white font-semibold mb-4">
              Follow Us
            </h3>
            <div className="flex gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-gray-600 dark:text-gray-400 ${social.color} transition-all duration-300 hover:scale-110`}
                    aria-label={social.name}
                  >
                    <Icon className="w-6 h-6" />
                  </a>
                );
              })}
            </div>
            <div className="mt-4">
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Connect with us on social media for updates and offers!
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-slate-800 mt-8 pt-8 text-center">
          <p className="text-gray-500 dark:text-gray-400 text-base">
            © {new Date().getFullYear()} AccessHub. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
