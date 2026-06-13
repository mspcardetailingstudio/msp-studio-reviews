"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import Counter from "./Counter";
import { trustStats } from "@/lib/data";

export default function TrustSection() {
  return (
    <section className="relative border-y border-bone/10 bg-charcoal py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.2fr_2fr] md:items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="eyebrow">Trusted Across Mysuru</span>
            <h2 className="mt-3 font-display text-3xl uppercase leading-tight text-bone md:text-4xl">
              A reputation built panel by panel.
            </h2>
            <div className="mt-5 flex items-center gap-3">
              <div className="flex text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <span className="font-display text-lg text-bone">4.8</span>
              <span className="text-sm text-steel">on Google · 176+ reviews</span>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-bone/10 sm:grid-cols-4">
            {trustStats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="flex flex-col items-center justify-center gap-2 bg-panel px-4 py-8 text-center"
              >
                <div className="font-display text-3xl text-gold md:text-4xl">
                  <Counter value={stat.value} decimals={stat.decimals} suffix={stat.suffix} />
                </div>
                <div className="text-[10px] uppercase tracking-widest2 text-steel md:text-xs">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
