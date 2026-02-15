import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition duration-300 ${
        isScrolled
          ? 'bg-[#1a1c1b]/95 backdrop-blur-md shadow-lg shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[87.5rem] mx-auto px-6 md:px-10 py-5 flex items-center justify-between">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="text-[#d9fb06] font-bold text-xl tracking-tight"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          PANKAJ SINGH
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-[#dfddd6] hover:text-[#d9fb06] px-5 py-2 text-sm font-medium tracking-wide uppercase transition-colors duration-300"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="ml-4 bg-[#d9fb06] text-[#1a1c1b] px-6 py-2.5 rounded-full text-sm font-semibold uppercase tracking-wide hover:opacity-90 transition-opacity duration-300"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Hire Me
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-[#dfddd6] p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#1a1c1b]/98 backdrop-blur-md border-t border-[#3f4816]/50">
          <nav className="flex flex-col px-6 py-6 gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-[#dfddd6] hover:text-[#d9fb06] py-3 text-base font-medium uppercase tracking-wide transition-colors duration-300"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="mt-4 bg-[#d9fb06] text-[#1a1c1b] px-6 py-3 rounded-full text-sm font-semibold uppercase tracking-wide text-center hover:opacity-90 transition-opacity duration-300"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Hire Me
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
