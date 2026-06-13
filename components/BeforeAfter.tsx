"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { MoveHorizontal } from "lucide-react";
import { beforeAfterSets } from "@/lib/data";

function BeforeAfterSlider({
  before,
  after,
  title,
}: {
  before: string;
  after: string;
  title: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);

  const updatePos = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const percent = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, percent)));
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
    >
      <div
        ref={containerRef}
        onMouseMove={(e) => dragging && updatePos(e.clientX)}
        onMouseDown={(e) => {
          setDragging(true);
          updatePos(e.clientX);
        }}
        onMouseUp={() => setDragging(false)}
        onMouseLeave={() => setDragging(false)}
        onTouchMove={(e) => updatePos(e.touches[0].clientX)}
        className="relative aspect-[16/10] w-full select-none overflow-hidden rounded-3xl border border-bone/10"
      >
        {/* After image (base layer) */}
        <Image
          src={after}
          alt={`${title} — after detailing`}
          fill
          className="pointer-events-none object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />

        {/* Before image (clipped) */}
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        >
          <Image
            src={before}
            alt={`${title} — before detailing`}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div className="absolute left-3 top-3 rounded-full bg-obsidian/70 px-3 py-1 font-display text-[10px] uppercase tracking-widest2 text-bone backdrop-blur">
            Before
          </div>
        </div>

        <div className="absolute right-3 top-3 rounded-full bg-gold/90 px-3 py-1 font-display text-[10px] uppercase tracking-widest2 text-obsidian">
          After
        </div>

        {/* Divider */}
        <div
          className="absolute inset-y-0 z-10 w-0.5 bg-gold"
          style={{ left: `${pos}%` }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold text-obsidian shadow-lg">
            <MoveHorizontal size={18} />
          </div>
        </div>
      </div>
      <h3 className="mt-4 font-display text-lg uppercase tracking-wide text-bone">{title}</h3>
    </motion.div>
  );
}

export default function BeforeAfter() {
  return (
    <section id="transformations" className="relative bg-charcoal py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="eyebrow">The Transformation</span>
          <h2 className="mt-3 font-display text-4xl uppercase leading-tight text-bone md:text-5xl">
            Drag the line. <span className="text-gradient-gold">See the difference.</span>
          </h2>
          <p className="mt-4 text-steel">
            Real cars, real results — every transformation captured under the same studio lighting.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">
          {beforeAfterSets.map((set) => (
            <BeforeAfterSlider key={set.title} {...set} />
          ))}
        </div>
      </div>
    </section>
  );
}
