import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/bakeryData';

const NAV_LINKS = [
  { href: '#menu', label: 'Menu' },
  { href: '#booking', label: 'Book Pickup' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF6F0]/95 backdrop-blur-md border-b border-[#E4D7C8]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#2C1B12] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C2852C] rounded-sm"
        >
          {BUSINESS_INFO.name}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#664D3E]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#2C1B12] border-b border-transparent hover:border-[#C2852C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C2852C]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#booking"
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#2C1B12] text-[#FAF6F0] text-xs font-semibold tracking-wide hover:bg-[#432B1E] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2852C]"
          >
            Reserve Slot
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#2C1B12] hover:bg-[#F2EAE0] transition-colors focus-visible:outline-2 focus-visible:outline-[#C2852C]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#E4D7C8] bg-[#FAF6F0] px-5 pb-6 pt-3"
        >
          <ul className="flex flex-col divide-y divide-[#E4D7C8]/70">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={handleLinkClick}
                  className="block py-3.5 text-base font-medium text-[#2C1B12] hover:text-[#8C5913] transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#booking"
            onClick={handleLinkClick}
            className="mt-4 w-full inline-flex items-center justify-center px-5 py-3 rounded-lg bg-[#2C1B12] text-[#FAF6F0] text-sm font-semibold hover:bg-[#432B1E] transition-colors"
          >
            Reserve Pickup Slot
          </a>
        </nav>
      )}
    </header>
  );
}
