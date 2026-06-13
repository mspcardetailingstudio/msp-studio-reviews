"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { reviews, Review } from "@/lib/data";

const categories: Review["category"][] = [
  "Quality",
  "Ceramic Coating",
  "Paint Protection",
  "Customer Service",
];

export default function Reviews() {
  const [active, setActive] = useState<Review["category"]>("Ceramic Coating");

  const filtered = reviews.filter((r) => r.category === active);

  return (
    <section id="reviews" className="relative bg-obsidian py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
          >
            <span className="eyebrow">What Owners Say</span>
            <h2 className="mt-3 font-display text-4xl uppercase leading-tight text-bone md:text-5xl">
              Reviews that read like
              <br />
              <span className="text-gradient-gold">a service log.</span>
            </h2>
          </motion.div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`rounded-full border px-5 py-2 font-display text-xs uppercase tracking-[0.18em] transition-all duration-300 ${
                  active === cat
                    ? "border-gold bg-gold text-obsidian"
                    : "border-bone/15 text-steel hover:border-gold/60 hover:text-gold"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="flex gap-6 overflow-x-auto pb-4 [scrollbar-width:thin] snap-x snap-mandatory"
            >
              {filtered.map((review, i) => (
                <motion.article
                  key={review.name}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="glass-card relative flex min-w-[300px] max-w-sm flex-shrink-0 snap-start flex-col gap-5 rounded-3xl p-8 md:min-w-[380px]"
                >
                  <Quote className="text-gold/40" size={32} />
                  <p className="text-balance font-body text-base leading-relaxed text-bone/85 md:text-lg">
                    {review.text}
                  </p>
                  <div className="mt-auto flex items-center justify-between border-t border-bone/10 pt-4">
                    <div>
                      <div className="font-display text-sm uppercase tracking-wide text-bone">
                        {review.name}
                      </div>
                      <div className="text-xs text-steel">{review.vehicle}</div>
                    </div>
                    <div className="flex text-gold">
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star key={idx} size={14} fill="currentColor" strokeWidth={0} />
                      ))}
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
