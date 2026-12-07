import React from 'react';
import {
  ArrowUp,
  Phone,
  MapPin,
  Linkedin,
  Globe,
  MessageCircle,
} from 'lucide-react';
import { COMPANY, NAV_LINKS } from '../data/content';
import { BrandLogo } from './BrandElements';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#01447E] text-white">
      <div className="container-corporate py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <BrandLogo inverted />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#93CFF4]/90">
              {COMPANY.tagline}
            </p>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-white/65">
              Connecting businesses worldwide to reliable suppliers with
              transparency, quality, and end-to-end export coordination.
            </p>

            {/* Social / Direct Channels */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href={COMPANY.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Connect with Centro Connect on WhatsApp"
                title="WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[#93CFF4] transition-colors hover:border-[#4EB9F4] hover:bg-white/15 hover:text-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
              <span
                title="LinkedIn profile placeholder (not yet linked)"
                aria-label="LinkedIn profile placeholder"
                className="flex h-9 w-9 cursor-default items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[#93CFF4]/60"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </span>
              <span
                title="Global trade portal placeholder"
                aria-label="Global portal placeholder"
                className="flex h-9 w-9 cursor-default items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[#93CFF4]/60"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-[#93CFF4]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/80 transition-colors hover:text-[#4EB9F4]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-[#93CFF4]">
              Contact Information
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-white/85">
              <li className="flex items-start gap-3">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#4EB9F4]"
                  aria-hidden="true"
                />
                <a
                  href={COMPANY.phoneHref}
                  className="transition-colors hover:text-[#93CFF4]"
                >
                  {COMPANY.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#4EB9F4]"
                  aria-hidden="true"
                />
                <span className="leading-relaxed">{COMPANY.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-8 sm:flex-row">
          <p className="text-xs text-white/70">{COMPANY.copyright}</p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-all hover:border-[#4EB9F4] hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4EB9F4]"
          >
            Back to Top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
