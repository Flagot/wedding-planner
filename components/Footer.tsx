"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();

  if (pathname?.startsWith("/admin")) return null;

  return (
    <footer className="border-t border-primary/30 bg-primary/20">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="font-playfair text-xl font-bold text-charcoal">
              Yared Weddings
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
              Creating unforgettable wedding experiences with elegance, care, and attention to every detail.
            </p>
          </div>

          <div>
            <h4 className="font-playfair text-lg font-semibold text-charcoal">Quick Links</h4>
            <ul className="mt-3 space-y-2">
              <li>
                <Link href="/" className="text-sm text-charcoal/70 hover:text-accent">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-sm text-charcoal/70 hover:text-accent">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-sm text-charcoal/70 hover:text-accent">
                  Book Now
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-playfair text-lg font-semibold text-charcoal">Contact Us</h4>
            <ul className="mt-3 space-y-2 text-sm text-charcoal/70">
              <li>123 Wedding Lane, Bliss City</li>
              <li>hello@yaredweddings.com</li>
              <li>(555) 123-4567</li>
            </ul>
            <div className="mt-4 flex gap-4">
              {["facebook", "instagram", "pinterest"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-charcoal/10 text-charcoal transition-colors hover:bg-accent hover:text-white"
                  aria-label={social}
                >
                  <span className="text-xs uppercase">{social[0]}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-primary/30 pt-6 text-center text-sm text-charcoal/50">
          © {new Date().getFullYear()} Yared Weddings. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
