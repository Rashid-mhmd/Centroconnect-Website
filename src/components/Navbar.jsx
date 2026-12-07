import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS } from '../data/content';
import { BrandLogo } from './BrandElements';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);

      const offsets = NAV_LINKS.map((item) => {
        const el = document.querySelector(item.href);
        if (!el) return { href: item.href, top: Infinity };
        return { href: item.href, top: el.getBoundingClientRect().top };
      });

      const current = offsets
        .filter((item) => item.top <= 140)
        .sort((a, b) => b.top - a.top)[0];

      if (current) {
        setActiveSection(current.href);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#01569D]/10 shadow-nav'
          : 'border-b border-slate-100'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="container-corporate flex h-20 items-center justify-between"
      >
        <BrandLogo />

        {/* Desktop Links */}
        <div className="hidden items-center gap-8 lg:flex">
          <ul className="flex items-center gap-7">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`group relative py-2 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4EB9F4] rounded ${
                      isActive
                        ? 'text-[#01569D] font-semibold'
                        : 'text-[#172B3A]/80 hover:text-[#01569D]'
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute bottom-0 left-0 h-0.5 rounded-full bg-[#3F6DCD] transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#01569D] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#3F6DCD] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4EB9F4] focus-visible:ring-offset-2"
          >
            Get in Touch
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#01569D]/15 bg-[#F5F9FC] text-[#01569D] transition-colors hover:bg-[#93CFF4]/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4EB9F4] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <div
        id="mobile-menu"
        className={`overflow-hidden border-t border-slate-100 bg-white transition-all duration-300 lg:hidden ${
          mobileOpen ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="container-corporate flex flex-col gap-2 py-4">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className={`rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#F5F9FC] text-[#01569D] font-semibold'
                    : 'text-[#172B3A]/85 hover:bg-[#F5F9FC] hover:text-[#01569D]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <a
            href="#contact"
            onClick={handleNavClick}
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#01569D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#3F6DCD]"
          >
            Get in Touch
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
