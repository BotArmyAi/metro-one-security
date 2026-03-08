"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChatBubbleBottomCenterTextIcon } from "@heroicons/react/24/solid";

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="fixed bottom-6 right-6 z-50"
        >
          <Link
            href="/contact"
            className="flex items-center gap-2 px-5 py-3 bg-accent hover:bg-accent-hover text-white font-semibold rounded-full shadow-xl shadow-accent/30 transition-all duration-200 hover:shadow-2xl hover:shadow-accent/40 hover:scale-105"
          >
            <ChatBubbleBottomCenterTextIcon className="h-5 w-5" />
            <span className="hidden sm:inline">Get a Quote</span>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
