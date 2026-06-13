"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/data";

export default function Services() {
  return (
    <section id="services" className="relative bg-obsidian py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl"
        >
          <span className="eyebrow">Our Services</span>
          <h2 className="mt-3 font-display text-4xl uppercase leading-tight text-bone md:text-5xl">
            Every finish, <span className="text-gradient-gold">engineered with intent.</span>
          </h2>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-bone/10 bg-bone/10 sm:grid-cols-2">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.1 }}
              className="group relative flex aspect-[4/3] flex-col justify-end overflow-hidden bg-charcoal p-8 md:p-10"
            >
              <Image
                src={service.image}
                alt={service.title}
                fill
                className="object-cover opacity-40 transition-all duration-700 ease-out group-hover:scale-110 group-hover:opacity-60"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/60 to-transparent" />

              <span className="relative z-10 font-mono text-xs text-gold/80">{service.tag}</span>

              <div className="relative z-10 mt-3 flex items-center justify-between">
                <h3 className="font-display text-2xl uppercase tracking-tight text-bone transition-colors group-hover:text-gold md:text-3xl">
                  {service.title}
                </h3>
                <ArrowUpRight
                  className="text-bone/40 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-gold"
                  size={22}
                />
              </div>

              <p className="relative z-10 mt-3 max-h-0 overflow-hidden text-sm leading-relaxed text-steel opacity-0 transition-all duration-500 group-hover:max-h-28 group-hover:opacity-100">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
