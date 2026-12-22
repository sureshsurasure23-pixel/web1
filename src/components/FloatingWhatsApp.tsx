import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/bakeryData';

export function FloatingWhatsApp() {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order Now on WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 inline-flex items-center justify-center gap-2 w-12 h-12 sm:w-auto sm:h-auto sm:px-4 sm:py-3 rounded-full bg-[#1D7A46] text-[#FFFFFF] text-sm font-semibold shadow-lg hover:bg-[#166237] hover:scale-[1.03] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D7A46]"
    >
      <MessageCircle className="w-5 h-5" aria-hidden="true" />
      <span className="hidden sm:inline whitespace-nowrap">Order Now</span>
    </a>
  );
}
