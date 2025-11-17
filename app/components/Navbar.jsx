"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-[#EAF6FF] py-4">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-extrabold text-gray-800 flex items-center"
        >
          <Image src="/images/logo.png" width={200} height={100} />
          {/* CHEQ<span className="text-[#3B9DF8]">UEAME</span> */}
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          <Link
            href="#inquiry"
            className="text-gray-700 font-medium hover:text-[#3B9DF8] transition"
          >
            Inquiry
          </Link>
          <Link
            href="#plans"
            className="text-gray-700 font-medium hover:text-[#3B9DF8] transition"
          >
            Plans
          </Link>
          <Link
            href="#contact"
            className="bg-[#3B9DF8] hover:bg-[#1E88E5] text-white font-semibold py-2 px-5 rounded-full transition-all"
          >
            Contact Us
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden focus:outline-none"
        >
          <svg
            className="w-6 h-6 text-gray-800"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden mt-4 px-6 flex flex-col space-y-4">
          <Link
            href="#inquiry"
            className="text-gray-700 font-medium hover:text-[#3B9DF8] transition"
            onClick={() => setMenuOpen(false)}
          >
            Inquiry
          </Link>
          <Link
            href="#plans"
            className="text-gray-700 font-medium hover:text-[#3B9DF8] transition"
            onClick={() => setMenuOpen(false)}
          >
            Plans
          </Link>
          <Link
            href="#contact"
            className="bg-[#3B9DF8] hover:bg-[#1E88E5] text-white font-semibold py-2 px-5 rounded-full transition-all w-fit"
            onClick={() => setMenuOpen(false)}
          >
            Contact Us
          </Link>
        </div>
      )}
    </nav>
  );
}
