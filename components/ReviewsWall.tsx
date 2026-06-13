"use client";

import { motion } from "framer-motion";
import { Star, BadgeCheck } from "lucide-react";
import { googleReviews } from "@/lib/data";

function ReviewCard({ review }: { review: (typeof googleReviews)[number] }) {
  return (
    <div className="glass-card mx-3 flex w-72 flex-shrink-0 flex-col gap-3 rounded-2xl p-6 sm:w-80">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gold/15 font-display text-sm text-gold">
            {review.name.charAt(0)}
          </div>
          <div>
            <div className="flex items-center gap-1 font-display text-sm text-bone">
              {review.name}
              <BadgeCheck size={14} className="text-gold" />
            </div>
            <div className="flex text-gold">
              {Array.from({ length: review.rating }).map((_, i) => (
                <Star key={i} size={11} fill="currentColor" strokeWidth={0} />
              ))}
            </div>
          </div>
        </div>
      </div>
      <p className="text-sm leading-relaxed text-bone/80">{review.text}</p>
    </div>
  );
}

export default function ReviewsWall() {
  const row1 = [...googleReviews, ...googleReviews];
  const row2 = [...googleReviews.slice().reverse(), ...googleReviews.slice().reverse()];

  return (
    <section className="relative overflow-hidden bg-charcoal py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="eyebrow">Google Reviews Wall</span>
          <h2 className="mt-3 font-display text-4xl uppercase leading-tight text-bone md:text-5xl">
            176+ owners. <span className="text-gradient-gold">One verdict.</span>
          </h2>
        </motion.div>
      </div>

      <div className="relative mt-14 flex flex-col gap-6">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-charcoal to-transparent md:w-40" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-charcoal to-transparent md:w-40" />

        <div className="flex w-max animate-marquee">
          {row1.map((review, i) => (
            <ReviewCard key={`row1-${i}`} review={review} />
          ))}
        </div>
        <div className="flex w-max animate-marquee-rev">
          {row2.map((review, i) => (
            <ReviewCard key={`row2-${i}`} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
}
