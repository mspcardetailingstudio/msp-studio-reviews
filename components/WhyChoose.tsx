"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  Sparkles,
  Thermometer,
  Camera,
  FileCheck,
  Truck,
} from "lucide-react";
import { whyChoose } from "@/lib/data";

const icons = [ShieldCheck, Sparkles, Thermometer, Camera, FileCheck, Truck];

export default function WhyChoose() {
  return (
    <section className="relative bg-charcoal py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="eyebrow">Why MSP</span>
          <h2 className="mt-3 font-display text-4xl uppercase leading-tight text-bone md:text-5xl">
            The difference is in the <span className="text-gradient-gold">detail.</span>
          </h2>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyChoose.map((item, i) => {
            const Icon = icons[i % icons.length];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
                className="group relative overflow-hidden rounded-2xl border border-bone/10 bg-panel p-8 transition-colors duration-300 hover:border-gold/40"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-gold/30 text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-obsidian">
                  <Icon size={22} />
                </div>
                <h3 className="font-display text-lg uppercase tracking-wide text-bone">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-steel">{item.description}</p>

                <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-gold/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
