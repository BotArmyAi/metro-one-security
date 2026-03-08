"use client";

import { motion } from "framer-motion";
import { MapPinIcon } from "@heroicons/react/24/solid";

const serviceAreas = [
  { name: "Detroit", position: "top-[52%] left-[58%]" },
  { name: "Oakland County", position: "top-[30%] left-[52%]" },
  { name: "Macomb County", position: "top-[28%] left-[68%]" },
  { name: "Wayne County", position: "top-[58%] left-[48%]" },
  { name: "Washtenaw County", position: "top-[55%] left-[28%]" },
  { name: "Livingston County", position: "top-[32%] left-[30%]" },
];

export default function ServiceAreaMap() {
  return (
    <div className="relative w-full max-w-3xl mx-auto aspect-[4/3]">
      {/* Stylized map background */}
      <div className="absolute inset-0 rounded-2xl bg-navy-light/50 border border-white/10 overflow-hidden">
        {/* Grid lines for map effect */}
        <div className="absolute inset-0 opacity-10">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={`h-${i}`}
              className="absolute left-0 right-0 border-t border-accent"
              style={{ top: `${(i + 1) * 12}%` }}
            />
          ))}
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={`v-${i}`}
              className="absolute top-0 bottom-0 border-l border-accent"
              style={{ left: `${(i + 1) * 12}%` }}
            />
          ))}
        </div>

        {/* Radial coverage indicator */}
        <div className="absolute top-[45%] left-[55%] -translate-x-1/2 -translate-y-1/2 w-[60%] aspect-square rounded-full border-2 border-accent/20 bg-accent/5" />
        <div className="absolute top-[45%] left-[55%] -translate-x-1/2 -translate-y-1/2 w-[40%] aspect-square rounded-full border-2 border-accent/30 bg-accent/10" />
        <div className="absolute top-[45%] left-[55%] -translate-x-1/2 -translate-y-1/2 w-[20%] aspect-square rounded-full border-2 border-accent/50 bg-accent/20" />

        {/* Location pins */}
        {serviceAreas.map((area, i) => (
          <motion.div
            key={area.name}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 + 0.3, type: "spring" }}
            className={`absolute ${area.position} -translate-x-1/2 -translate-y-1/2 group cursor-pointer`}
          >
            <div className="relative">
              <MapPinIcon className="h-8 w-8 text-accent drop-shadow-lg" />
              <span className="absolute -top-1 -right-1 h-3 w-3 bg-green-400 rounded-full border-2 border-navy animate-pulse" />
            </div>
            <div className="absolute left-1/2 -translate-x-1/2 top-full mt-1 whitespace-nowrap bg-navy/90 text-white text-xs font-medium px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              {area.name}
            </div>
          </motion.div>
        ))}

        {/* "METRO DETROIT" label */}
        <div className="absolute top-[45%] left-[55%] -translate-x-1/2 -translate-y-1/2 text-accent/30 text-2xl font-bold tracking-widest pointer-events-none">
          METRO DETROIT
        </div>
      </div>
    </div>
  );
}
