'use client';
import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      // Agar click menu ya button ke bahar hua hai, tabhi close karo
      if (
        isMenuOpen &&
        menuRef.current &&
        !menuRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        setIsMenuOpen(false);
      }
    };

    // Sirf jab menu open ho tabhi listener add karo
    if (isMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMenuOpen]); // isMenuOpen ko dependency mein add kiya

  // Menu close karne ka function
  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-linear-to-r from-purple-600 to-purple-700 text-white shadow-lg">
      <nav className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold hover:text-purple-200 transition">
            BitLinks
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="hover:text-purple-200 transition">
              Home
            </Link>
            <Link href="/About" className="hover:text-purple-200 transition">
              About
            </Link>
            <Link href="/shorten" className="hover:text-purple-200 transition">
              Shorten
            </Link>
            <Link href="/Contact" className="hover:text-purple-200 transition">
              Contact Us
            </Link>
            <Link href="/shorten">
              <button className="bg-white cursor-pointer text-purple-600 px-5 py-2 rounded-lg font-semibold hover:bg-purple-50 transition shadow-md">
                Try Now
              </button>
            </Link>
            <button 
              onClick={() => window.open("https://github.com/talah-cpu", "_blank")} 
              className="flex cursor-pointer items-center gap-2 bg-purple-600 hover:bg-purple-700 font-semibold transition shadow-lg rounded-lg text-white px-2 py-1"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.49.5.09.66-.22.66-.48 0-.24-.01-.87-.01-1.71-2.78.61-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.05 1.53 1.05.9 1.54 2.36 1.1 2.94.84.09-.66.35-1.1.63-1.35-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.8c.85 0 1.72.11 2.52.33 1.9-1.29 2.74-1.02 2.74-1.02.55 1.37.21 2.39.1 2.64.64.7 1.02 1.59 1.02 2.68 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.86 0 1.34-.01 2.42-.01 2.75 0 .26.16.58.67.48A10.01 10.01 0 0 0 22 12c0-5.52-4.48-10-10-10z"
                />
              </svg>
              GitHub
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            ref={buttonRef}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden flex flex-col gap-1"
            aria-label="Toggle menu"
          >
            <span className="w-6 h-0.5 bg-white"></span>
            <span className="w-6 h-0.5 bg-white"></span>
            <span className="w-6 h-0.5 bg-white"></span>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div
            ref={menuRef}
            className="md:hidden mt-4 flex flex-col gap-4 bg-purple-700 p-4 rounded-lg"
          >
            <Link href="/" onClick={closeMenu} className="hover:text-purple-200 transition">
              Home
            </Link>
            <Link href="/About" onClick={closeMenu} className="hover:text-purple-200 transition">
              About
            </Link>
            <Link href="/shorten" onClick={closeMenu} className="hover:text-purple-200 transition">
              Shorten
            </Link>
            <Link href="/Contact" onClick={closeMenu} className="hover:text-purple-200 transition">
              Contact Us
            </Link>
            <Link href="/shorten" onClick={closeMenu}>
              <button className="bg-white text-purple-600 px-5 py-2 rounded-lg font-semibold hover:bg-purple-50 transition shadow-md w-full">
                Try Now
              </button>
            </Link>
            <button
              onClick={() => {
                window.open("https://github.com/talah-cpu", "_blank");
                closeMenu();
              }}
              className="bg-purple-800 px-5 py-2 rounded-lg font-semibold hover:bg-purple-900 transition shadow-md w-full"
            >
              GitHub
            </button>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;