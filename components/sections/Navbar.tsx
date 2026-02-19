'use client';

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#solutions', label: 'Solutions' },
    { href: '#how-it-works', label: 'How It Works' },
    { href: '#case-studies', label: 'Case Studies' },
    { href: '#about', label: 'About' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100'
          : 'bg-transparent'
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex flex-col leading-none select-none">
            {/* Wordmark: Inter SemiBold, tight tracking */}
            <div className="flex items-baseline" style={{ letterSpacing: '-0.03em' }}>
              <span
                className="text-[1.75rem] font-sans font-semibold"
                style={{
                  background: 'linear-gradient(135deg, #5227FF 0%, #FF9FFC 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Z
              </span>
              <span
                className={`text-[1.75rem] font-sans font-semibold transition-colors duration-300 ${
                  isScrolled ? 'text-gray-900' : 'text-white'
                }`}
                style={{ letterSpacing: '-0.03em' }}
              >
                ertain
              </span>
            </div>
            {/* Tagline: same font, Regular weight, gradient */}
            <div
              className="text-[9px] font-sans font-normal tracking-[0.08em] mt-[1px]"
              style={{
                background: 'linear-gradient(90deg, #5227FF 0%, #00D4FF 50%, #FF9FFC 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              automate · integrate · manage
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`font-medium transition-colors duration-200 ${
                  isScrolled
                    ? 'text-gray-700 hover:text-zertain-primary'
                    : 'text-white/90 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <a
              href="#contact"
              className="px-6 py-3 rounded-full bg-gradient-to-r from-zertain-blue to-zertain-secondary text-white font-semibold hover:shadow-xl hover:shadow-zertain-blue/30 transition-all duration-300 hover:scale-105"
            >
              Book a Demo
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 ${isScrolled ? 'text-gray-700' : 'text-white'}`}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className={`md:hidden absolute top-full left-0 right-0 border-t ${
            isScrolled
              ? 'bg-white/95 backdrop-blur-md border-gray-100 shadow-lg'
              : 'bg-zertain-darkBg/95 backdrop-blur-xl border-white/10'
          }`}>
            <div className="container-custom py-6 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`block font-medium transition-colors py-2 ${
                    isScrolled
                      ? 'text-gray-700 hover:text-zertain-primary'
                      : 'text-white/90 hover:text-white'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                className="block w-full text-center px-6 py-3 rounded-full bg-gradient-to-r from-zertain-blue to-zertain-secondary text-white font-semibold"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Book a Demo
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
