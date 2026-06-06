"use client";

import { useState } from "react";

interface PortfolioItem {
  src: string;
  title: string;
  category: "Ceremonies" | "Receptions" | "Décor" | "Details";
}

const items: PortfolioItem[] = [
  {
    src: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=900&q=80",
    title: "Garden Vows",
    category: "Ceremonies",
  },
  {
    src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=900&q=80",
    title: "Golden Hour Aisle",
    category: "Ceremonies",
  },
  {
    src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900&q=80",
    title: "Candlelit Reception",
    category: "Receptions",
  },
  {
    src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=900&q=80",
    title: "Ballroom Celebration",
    category: "Receptions",
  },
  {
    src: "https://images.unsplash.com/photo-1464360182602-928a98d93c48?w=900&q=80",
    title: "Floral Tablescape",
    category: "Décor",
  },
  {
    src: "https://images.unsplash.com/photo-1478146896981-b80fe463b330?w=900&q=80",
    title: "Arch of Blooms",
    category: "Décor",
  },
  {
    src: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=900&q=80",
    title: "The Rings",
    category: "Details",
  },
  {
    src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=900&q=80",
    title: "Bridal Bouquet",
    category: "Details",
  },
];

const categories = ["All", "Ceremonies", "Receptions", "Décor", "Details"] as const;

export default function Portfolio() {
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");
  const [lightbox, setLightbox] = useState<PortfolioItem | null>(null);

  const filtered =
    filter === "All" ? items : items.filter((i) => i.category === filter);

  return (
    <section id="portfolio" className="bg-cream py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-accent">
            Our Work
          </p>
          <h2 className="mt-3 font-playfair text-3xl font-bold text-charcoal sm:text-4xl">
            Portfolio
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-charcoal/70">
            A glimpse into the unforgettable weddings we&apos;ve brought to life.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                filter === c
                  ? "bg-charcoal text-white"
                  : "bg-white text-charcoal hover:bg-primary"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {filtered.map((item) => (
            <button
              key={item.title}
              onClick={() => setLightbox(item)}
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl shadow-md focus:outline-none focus:ring-2 focus:ring-accent"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.src}
                alt={item.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-charcoal/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="p-4 text-left">
                  <p className="font-playfair text-lg font-semibold text-white">
                    {item.title}
                  </p>
                  <p className="text-xs uppercase tracking-wider text-primary">
                    {item.category}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-charcoal/90 p-4"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute right-6 top-6 text-3xl text-white/80 hover:text-white"
            aria-label="Close"
          >
            &times;
          </button>
          <figure
            className="max-h-[85vh] max-w-3xl overflow-hidden rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={lightbox.src}
              alt={lightbox.title}
              className="max-h-[80vh] w-full object-contain"
            />
            <figcaption className="bg-white p-4 text-center">
              <p className="font-playfair text-lg font-semibold text-charcoal">
                {lightbox.title}
              </p>
              <p className="text-xs uppercase tracking-wider text-accent">
                {lightbox.category}
              </p>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
