// components/sections/Testimonials.tsx
"use client";

import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { motion } from "framer-motion";
import {
  CheckCircle,
  MessageCircle,
  Quote,
  Sparkles,
  Star,
} from "lucide-react";
import Image from "next/image";
import { useRef } from "react";

const testimonials = [
  {
    id: 1,
    name: "Mohammed Abdullah",
    role: "Content Creator",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    rating: 5,
    review:
      "Amazing service! Got ChatGPT+ within 5 minutes of payment. The support team is super responsive on WhatsApp. Highly recommended!",
    date: "2 days ago",
    verified: true,
    product: "ChatGPT+",
  },
  {
    id: 2,
    name: "Fatima Zahra",
    role: "Graphic Designer",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    rating: 5,
    review:
      "Canva Pro at just ₹399? That's a steal! The account works perfectly and the delivery was instant. Will definitely buy more tools.",
    date: "5 days ago",
    verified: true,
    product: "Canva Pro",
  },
  {
    id: 3,
    name: "Ahmed Hassan",
    role: "Digital Marketer",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    rating: 5,
    review:
      "Semrush for ₹599? Unbelievable! The account is fully functional and saved me thousands. Best decision ever!",
    date: "1 week ago",
    verified: true,
    product: "Semrush",
  },
  {
    id: 4,
    name: "Ayesha Siddiqui",
    role: "Video Editor",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    rating: 4,
    review:
      "Adobe Creative Cloud subscription is a game-changer. Got everything I need at 70% off. Support is amazing!",
    date: "3 days ago",
    verified: true,
    product: "Adobe CC",
  },
  {
    id: 5,
    name: "Bilal Ahmad",
    role: "Startup Founder",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
    rating: 5,
    review:
      "YouTube Premium at just ₹249? This is insane! The process was smooth and I got access immediately. 10/10 service!",
    date: "4 days ago",
    verified: true,
    product: "YouTube Premium",
  },
  {
    id: 6,
    name: "Maryam Khan",
    role: "Freelance Writer",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop",
    rating: 5,
    review:
      "Grammarly Premium is a must-have for writers. Got it at such an affordable price. The WhatsApp support is quick and helpful!",
    date: "6 days ago",
    verified: true,
    product: "Grammarly",
  },
  {
    id: 7,
    name: "Omar Farooq",
    role: "Business Analyst",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop",
    rating: 5,
    review:
      "Perplexity AI is a game-changer for research. Got it at an amazing price. Highly recommend AccessHub!",
    date: "1 day ago",
    verified: true,
    product: "Perplexity",
  },
  {
    id: 8,
    name: "Sofia Rahman",
    role: "UI/UX Designer",
    image:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=100&h=100&fit=crop",
    rating: 5,
    review:
      "Figma Pro at this price? Unreal! The account works perfectly and support is super responsive.",
    date: "2 weeks ago",
    verified: true,
    product: "Figma",
  },
  {
    id: 9,
    name: "Ibrahim Ali",
    role: "YouTuber",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop",
    rating: 5,
    review:
      "CapCut Pro for video editing is a must. Got it instantly and the quality is amazing!",
    date: "5 days ago",
    verified: true,
    product: "CapCut Pro",
  },
  {
    id: 10,
    name: "Zainab Hussain",
    role: "Marketing Manager",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop",
    rating: 5,
    review:
      "The service is incredible! Got Midjourney access within minutes. Support team is very helpful and friendly.",
    date: "3 days ago",
    verified: true,
    product: "Midjourney",
  },
  {
    id: 11,
    name: "Yusuf Khan",
    role: "Software Developer",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop",
    rating: 5,
    review:
      "GitHub Copilot at this price? Amazing! The account works perfectly. Highly recommended for developers.",
    date: "1 week ago",
    verified: true,
    product: "GitHub",
  },
  {
    id: 12,
    name: "Hafsa Noor",
    role: "Content Strategist",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop",
    rating: 5,
    review:
      "Jasper AI has transformed my content creation. Got it at such an affordable price. Thank you AccessHub!",
    date: "2 days ago",
    verified: true,
    product: "Jasper AI",
  },
];

export const Testimonials = () => {
  const plugin = useRef(
    Autoplay({
      delay: 3000,
      stopOnInteraction: true,
    }),
  );

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50 dark:from-slate-900 dark:to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-500/10 dark:bg-yellow-500/20 border border-yellow-500/20 mb-4"
          >
            <Star className="w-4 h-4 text-yellow-500" />
            <span className="text-sm font-medium text-yellow-600 dark:text-yellow-400">
              Trusted by 5000+ Customers
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            <span className="text-gray-900 dark:text-white">What Our </span>
            <span className="bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent">
              Customers Say
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
          >
            Join thousands of satisfied customers who saved big on premium tools
          </motion.p>
        </div>

        {/* Rating Summary */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col items-center justify-center mb-12"
        >
          <div className="flex items-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className="w-6 h-6 fill-yellow-400 text-yellow-400"
              />
            ))}
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            4.9 out of 5
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            Based on 1,500+ reviews
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="relative">
          <Carousel
            plugins={[plugin.current]}
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {testimonials.map((testimonial) => (
                <CarouselItem
                  key={testimonial.id}
                  className="md:basis-1/2 lg:basis-1/3"
                >
                  <div className="p-1">
                    <Card className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 shadow-lg hover:shadow-xl transition-all duration-300">
                      <CardContent className="p-6">
                        {/* Header */}
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className="relative w-12 h-12 rounded-full overflow-hidden">
                              <Image
                                src={testimonial.image}
                                alt={testimonial.name}
                                fill
                                className="object-cover"
                              />
                            </div>
                            <div>
                              <h4 className="font-semibold text-gray-900 dark:text-white">
                                {testimonial.name}
                              </h4>
                              <p className="text-xs text-gray-500 dark:text-gray-400">
                                {testimonial.role}
                              </p>
                            </div>
                          </div>
                          <Quote className="w-8 h-8 text-indigo-500/20 dark:text-indigo-400/20" />
                        </div>

                        {/* Rating */}
                        <div className="flex items-center gap-1 mb-3">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < testimonial.rating
                                  ? "fill-yellow-400 text-yellow-400"
                                  : "text-gray-300 dark:text-gray-600"
                              }`}
                            />
                          ))}
                          <span className="text-xs text-gray-500 dark:text-gray-400 ml-2">
                            {testimonial.date}
                          </span>
                        </div>

                        {/* Review */}
                        <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-4">
                          {testimonial.review}
                        </p>

                        {/* Footer */}
                        <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-slate-700">
                          <div className="flex items-center gap-1">
                            <MessageCircle className="w-4 h-4 text-green-500" />
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                              Bought: {testimonial.product}
                            </span>
                          </div>

                          {testimonial.verified && (
                            <div className="flex items-center gap-1">
                              <CheckCircle className="w-4 h-4 text-green-500" />
                              <span className="text-xs text-green-600 dark:text-green-400">
                                Verified
                              </span>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </div>
    </section>
  );
};
