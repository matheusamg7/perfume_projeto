"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-champion-dark/80 backdrop-blur-xl border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link
            href="/"
            className="group relative text-2xl font-light text-white tracking-wide"
          >
            <span className="relative z-10">CHAMPION</span>
            <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-white group-hover:w-full transition-all duration-700"></div>
          </Link>

          {/* Menu Desktop */}
          <ul className="hidden md:flex items-center gap-12">
            <li>
              <Link
                href="/"
                className="relative text-sm font-light text-champion-gray/70 hover:text-white transition-colors group"
              >
                Home
                <div className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white group-hover:w-full transition-all duration-500"></div>
              </Link>
            </li>
            <li>
              <Link
                href="/sobre"
                className="relative text-sm font-light text-champion-gray/70 hover:text-white transition-colors group"
              >
                Sobre
                <div className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white group-hover:w-full transition-all duration-500"></div>
              </Link>
            </li>
            <li>
              <Link
                href="/comprar"
                className="relative px-6 py-2 text-sm font-light text-white border border-white/20 hover:bg-white hover:text-champion-dark transition-all duration-300"
              >
                Em breve
              </Link>
            </li>
          </ul>

          {/* Menu Mobile - Hamburger minimalista */}
          <button
            className="md:hidden relative w-8 h-8 flex flex-col items-center justify-center gap-1.5 group"
            aria-label="Menu"
          >
            <span className="w-6 h-[1px] bg-white transition-all duration-300 group-hover:w-8"></span>
            <span className="w-4 h-[1px] bg-white transition-all duration-300 group-hover:w-8"></span>
          </button>
        </div>
      </nav>
    </header>
  );
}
