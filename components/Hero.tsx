"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Phone } from "lucide-react";
import MagneticButton from "./MagneticButton";
import { studio, trustStats } from "@/lib/data";
import Counter from "./Counter";

const headlineWords = ["Transforming", "Cars", "Into", "Showpieces"];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] w-full flex-col overflow-hidden bg-obsidian"
    >
      {/* Background image */}
      <div className="absolute inset-0 overflow-hidden">
        <div data-parallax="0.18" className="absolute inset-x-0 -top-[10%] h-[120%]">
          <Image
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2400&auto=format&fit=crop"
            alt="Glossy black sports car under studio lighting"
            fill
            priority
            className="object-cover object-center opacity-50"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/40 via-obsidian/70 to-obsidian" />
        <div className="absolute inset-0 bg-radial-fade" />
      </div>

      {/* Signature gold polish sweep */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 h-[160%] w-1/3 bg-gold-sweep opacity-60 animate-sweep" />
      </div>

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pt-28 text-center md:px-10">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="eyebrow mb-6"
        >
          Mysuru&rsquo;s Premium Detailing Studio
        </motion.span>

        <h1 className="mx-auto max-w-5xl font-display text-[12vw] font-semibold uppercase leading-[0.95] tracking-tight text-bone md:text-[7vw] lg:text-[6vw]">
          {headlineWords.map((word, i) => (
            <span key={word} className="block overflow-hidden md:inline-block md:pr-4">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{
                  duration: 0.9,
                  delay: 0.2 + i * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`inline-block ${
                  word === "Showpieces" ? "text-gradient-gold" : ""
                }`}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.85 }}
          className="mx-auto mt-6 max-w-xl text-balance font-body text-base text-steel md:text-lg"
        >
          Premium car detailing, ceramic coating &amp; paint protection —
          engineered for showroom-grade finishes that last.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.05 }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <MagneticButton href={`https://wa.me/${studio.whatsapp}`}>
            Book a Detail
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </MagneticButton>
          <MagneticButton href={`tel:${studio.phone}`} variant="secondary">
            <Phone size={16} />
            Call the Studio
          </MagneticButton>
        </motion.div>
      </div>

      {/* Floating stats */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.3 }}
        className="relative z-10 mx-auto mb-10 grid w-[92%] max-w-4xl grid-cols-2 gap-4 rounded-2xl border border-bone/10 bg-obsidian/40 p-6 backdrop-blur-xl sm:grid-cols-4 md:mb-14"
      >
        {trustStats.map((stat) => (
          <div key={stat.label} className="text-center">
            <div className="font-display text-2xl text-gold md:text-3xl">
              <Counter value={stat.value} decimals={stat.decimals} suffix={stat.suffix} />
            </div>
            <div className="mt-1 text-[10px] uppercase tracking-widest2 text-steel md:text-xs">
              {stat.label}
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
