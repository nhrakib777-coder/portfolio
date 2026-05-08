'use client';
import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navLinks = ['About', 'Skills', 'Certificates', 'Projects', 'Contact'];

  return (
    <nav className="fixed w-full z-50 bg-bg-primary/50 backdrop-blur-sm py-4">
      <div className="max-w-7xl mx-auto px-4 flex items-center">
        
        {/* LEFT LOGO */}
        <Link href="/" className="text-blue-500 font-semibold tracking-widest">
          COD<span className='text-purple-400 font-bold text-2xl'>i</span>FY
        </Link>

        {/* CENTERED DESKTOP MENU - THIS IS THE FIX */}
        <div className="flex-1 flex justify-center gap-8">
          <div className="hidden md:flex gap-8">
            {navLinks.map(link => (
              <a 
                key={link} 
                href={`#${link.toLowerCase()}`} 
                className="text-gray-400 hover:text-white text-sm transition"
              >
                {link}
              </a>
            ))}
          </div>
        </div>

        {/* RIGHT MOBILE BUTTON */}
        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-white">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* MOBILE DROPDOWN */}
      {isMenuOpen && (
        <div className="md:hidden bg-bg-card mt-2 py-4 px-4">
          {navLinks.map(link => (
            <a key={link} href={`#${link.toLowerCase()}`} className="block py-2 text-gray-300">
              {link}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}