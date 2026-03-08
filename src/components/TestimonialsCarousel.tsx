"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeftIcon, ChevronRightIcon, StarIcon } from "@heroicons/react/24/solid";

const testimonials = [
  {
    name: "Michael Chen",
    role: "VP of Operations, Apex Financial Group",
    text: "Metro One Security transformed our corporate security program. Their officers are professional, well-trained, and truly care about our employees' safety. We've seen a 60% reduction in incidents since partnering with them.",
    rating: 5,
  },
  {
    name: "Sarah Rodriguez",
    role: "Event Director, Detroit Convention Center",
    text: "We rely on Metro One for all our major events. Their team handles crowds of 10,000+ with professionalism and calm authority. They're an essential part of every successful event we produce.",
    rating: 5,
  },
  {
    name: "David Thompson",
    role: "Property Manager, Lakeside Estates HOA",
    text: "Our residents feel safer than ever since Metro One took over our community patrol. Their officers know our neighborhood by name, and their response times are exceptional.",
    rating: 5,
  },
  {
    name: "Jennifer Walsh",
    role: "Regional Loss Prevention, Sterling Retail",
    text: "Metro One's retail security team has been instrumental in reducing shrinkage at our Metro Detroit locations. Professional, discreet, and incredibly effective.",
    rating: 5,
  },
];

export default function TestimonialsCarousel() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <div className="relative max-w-4xl mx-auto">
      <div className="overflow-hidden rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-8 sm:p-12 min-h-[280px] flex items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.4 }}
            className="w-full text-center"
          >
            <div className="flex justify-center gap-1 mb-6">
              {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                <StarIcon key={i} className="h-5 w-5 text-yellow-400" />
              ))}
            </div>
            <blockquote className="text-lg sm:text-xl text-white/90 leading-relaxed mb-8 italic">
              &ldquo;{testimonials[current].text}&rdquo;
            </blockquote>
            <div>
              <p className="text-white font-semibold">
                {testimonials[current].name}
              </p>
              <p className="text-white/50 text-sm mt-1">
                {testimonials[current].role}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="flex justify-center items-center gap-4 mt-6">
        <button
          onClick={prev}
          className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          aria-label="Previous testimonial"
        >
          <ChevronLeftIcon className="h-5 w-5" />
        </button>
        <div className="flex gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === current ? "w-8 bg-accent" : "w-2 bg-white/30"
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
        <button
          onClick={next}
          className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          aria-label="Next testimonial"
        >
          <ChevronRightIcon className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
