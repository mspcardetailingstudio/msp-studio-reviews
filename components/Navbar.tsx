"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import MagneticButton from "./MagneticButton";
import { studio } from "@/lib/data";

const links = [
  { label: "Services", href: "#services" },
  { label: "Before & After", href: "#transformations" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-bone/10 bg-obsidian/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
        <a href="#top" className="flex items-center gap-3">
          <Image
            src="/logo.webp"
            alt="MSP Car Detailing Studio logo"
            width={140}
            height={48}
            priority
            className="h-10 w-auto object-contain md:h-12"
          />
        </a>

        <div className="hidden items-center gap-10 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-display text-xs uppercase tracking-[0.2em] text-bone/70 transition-colors hover:text-gold"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:block">
          <MagneticButton
            href={`https://wa.me/${studio.whatsapp}`}
            variant="primary"
            className="px-6 py-3 text-xs"
          >
            Book Now
          </MagneticButton>
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
          className="text-bone lg:hidden"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="border-t border-bone/10 bg-obsidian/95 px-6 py-6 lg:hidden"
        >
          <div className="flex flex-col gap-5">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-display text-sm uppercase tracking-[0.2em] text-bone/80 hover:text-gold"
              >
                {link.label}
              </a>
            ))}
            <MagneticButton
              href={`https://wa.me/${studio.whatsapp}`}
              variant="primary"
              className="mt-2 w-full px-6 py-3 text-xs"
            >
              Book Now
            </MagneticButton>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
