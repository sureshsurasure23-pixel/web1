import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/bakeryData';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <footer className="bg-[#20130C] text-[#EAE0D5] border-t border-[#FAF6F0]/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-display text-2xl font-semibold text-[#FAF6F0] tracking-tight"
            >
              {BUSINESS_INFO.name}
            </a>
            <p className="mt-3 text-sm text-[#D6C5B4] leading-relaxed max-w-sm">
              {BUSINESS_INFO.address}
            </p>
            <p className="mt-3 text-sm">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="text-[#E5B567] hover:text-[#FAF6F0] transition-colors font-medium tabular-nums"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold text-[#E5B567] tracking-wide mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#menu" className="hover:text-[#FAF6F0] transition-colors">
                  Our Menu
                </a>
              </li>
              <li>
                <a href="#booking" className="hover:text-[#FAF6F0] transition-colors">
                  Book Pickup Slot
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#FAF6F0] transition-colors">
                  Customer Reviews
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#FAF6F0] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#FAF6F0] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold text-[#E5B567] tracking-wide mb-4">
              Connect
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={BUSINESS_INFO.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FAF6F0] transition-colors"
                >
                  View on Google Maps
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FAF6F0] transition-colors"
                >
                  Order on WhatsApp
                </a>
              </li>
              <li className="text-xs text-[#C7B39F] pt-2">
                {BUSINESS_INFO.openingStatusLabel} ({BUSINESS_INFO.openingStatusNote.toLowerCase()})
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#FAF6F0]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#C7B39F]">
          <p>&copy; {currentYear} {BUSINESS_INFO.name}. All rights reserved.</p>
          <p>Takeaway &amp; contact-based ordering · Varthur, Bengaluru</p>
        </div>
      </div>
    </footer>
  );
}
