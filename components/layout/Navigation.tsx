"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-corporate-dark border-b border-corporate-slate">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="font-display font-bold text-2xl">
            <span className="text-corporate-accent">JK Technology Limited </span>
          </Link>

          <div className="hidden md:flex gap-8 items-center">
            <Link href="#framework" className="hover:text-corporate-accent transition">
              How It Works
            </Link>
            <Link href="#packages" className="hover:text-corporate-accent transition">
              Packages
            </Link>
            <Link href="#faq" className="hover:text-corporate-accent transition">
              FAQ
            </Link>
            <Link href="/strategy-call" className="bg-corporate-accent hover:bg-blue-700 text-corporate-dark px-6 py-2 rounded font-semibold transition">
              Strategy Call
            </Link>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4 space-y-4 border-t border-corporate-slate pt-4">
            <Link href="#framework" className="block py-2 hover:text-corporate-accent">
              How It Works
            </Link>
            <Link href="#packages" className="block py-2 hover:text-corporate-accent">
              Packages
            </Link>
            <Link href="#faq" className="block py-2 hover:text-corporate-accent">
              FAQ
            </Link>
            <Link href="/strategy-call" className="block w-full bg-corporate-accent hover:bg-blue-700 text-corporate-dark px-6 py-2 rounded font-semibold text-center">
              Strategy Call
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
