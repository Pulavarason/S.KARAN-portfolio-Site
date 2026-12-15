"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Play } from "lucide-react";

type PortfolioMediaItem = {
  id: string;
  title: string;
  category: string;
  url: string;
  previewImage: string;
};

export default function PortfolioGrid({ items }: { items: PortfolioMediaItem[] }) {
  const categories = ["All", "Serial", "Vertical Series"];
  const [active, setActive] = useState("All");

  const visible =
    active === "All" ? items : items.filter((item) => item.category === active);

  return (
    <>
      {/* Filter tabs */}
      <div className="border-y border-[var(--line)]">
        <div className="section-pad flex flex-wrap gap-x-8 gap-y-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setActive(c)}
              aria-pressed={active === c}
              className={`relative py-5 font-sans text-[11px] uppercase tracking-widest2 transition-colors duration-300 ${
                active === c
                  ? "text-[var(--text)]"
                  : "text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              {c}
              <span
                className={`absolute bottom-3 left-0 h-px bg-[var(--accent)] transition-all duration-300 ${
                  active === c ? "w-full" : "w-0"
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Grid (key re-runs the scroll animation when the filter changes) */}
      <div
        key={active}
        className="section-pad grid grid-cols-1 gap-6 py-12 sm:grid-cols-2 lg:grid-cols-4 md:py-16"
      >
        {visible.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -80px 0px" }}
            transition={{ duration: 0.7, delay: (i % 4) * 0.1, ease: [0.65, 0, 0.35, 1] }}
          >
            <Link
              href={item.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${item.title}`}
              className="group block overflow-hidden rounded-md border border-[var(--line)] bg-[var(--bg)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_40px_-20px_rgba(10,8,25,0.45)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--bg-soft)]">
                <Image
                  src={item.previewImage}
                  alt={item.title}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#211b35]/10 transition-colors duration-500 group-hover:bg-[#211b35]/30" />
                <span className="absolute left-3 top-3 rounded-sm bg-[#211b35]/75 px-2 py-1 font-sans text-[9px] uppercase tracking-widest2 text-white backdrop-blur-sm">
                  {item.category}
                </span>
                <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--accent)] text-white transition-transform duration-500 group-hover:scale-110">
                  <Play size={15} fill="currentColor" strokeWidth={0} className="ml-0.5" />
                </span>
              </div>
              <div className="px-4 py-4">
                <h3 className="font-display text-base leading-snug text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
                  {item.title}
                </h3>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </>
  );
}
