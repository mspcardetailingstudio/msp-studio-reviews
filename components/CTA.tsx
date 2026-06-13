"use client";

import { motion } from "framer-motion";
import { MessageCircle, Phone } from "lucide-react";
import MagneticButton from "./MagneticButton";
import { studio } from "@/lib/data";

export default function CTA() {
  return (
    <section id="contact" className="relative overflow-hidden bg-obsidian py-24 md:py-36">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-4xl px-6 text-center md:px-10">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="eyebrow"
        >
          Ready When You Are
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-4 font-display text-5xl uppercase leading-[1.05] text-bone md:text-7xl"
        >
          Give your car the
          <br />
          <span className="text-gradient-gold">showroom finish.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mx-auto mt-6 max-w-xl text-steel"
        >
          Message us on WhatsApp for an instant quote, or call the studio to
          schedule your slot. Doorstep pickup available across Mysuru.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <MagneticButton href={`https://wa.me/${studio.whatsapp}`} className="px-10 py-5 text-sm">
            <MessageCircle size={18} />
            Chat on WhatsApp
          </MagneticButton>
          <MagneticButton href={`tel:${studio.phone}`} variant="secondary" className="px-10 py-5 text-sm">
            <Phone size={18} />
            {studio.phone}
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}
