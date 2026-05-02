"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-[#fafaf7]/95 backdrop-blur border-b border-[#e2d9c5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-2xl">🍄</span>
            <span className="font-bold text-[#2d5a3d] text-lg tracking-tight group-hover:text-[#4a7c59] transition-colors">
              Highland Mushrooms
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-[#4a7c59] ${
                  pathname === link.href
                    ? "text-[#4a7c59] border-b-2 border-[#4a7c59] pb-0.5"
                    : "text-[#555]"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/products"
              className="ml-2 bg-[#4a7c59] text-white text-sm font-semibold px-4 py-2 rounded-full hover:bg-[#2d5a3d] transition-colors"
            >
              Order Now
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-md text-[#555] hover:text-[#4a7c59]"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-[#e2d9c5] bg-[#fafaf7]">
          <nav className="flex flex-col px-4 py-3 gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-[#f0ebe0] hover:text-[#4a7c59] ${
                  pathname === link.href ? "text-[#4a7c59] bg-[#f0ebe0]" : "text-[#555]"
                }`}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/products"
              className="mt-2 bg-[#4a7c59] text-white text-sm font-semibold px-4 py-2 rounded-full text-center hover:bg-[#2d5a3d] transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              Order Now
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
