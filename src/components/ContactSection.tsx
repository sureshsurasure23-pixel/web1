import { Clock, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/bakeryData';

export function ContactSection() {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <section id="contact" className="py-20 lg:py-24 bg-[#FAF6F0]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Contact Details */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-[#8C5913] tracking-wide mb-2">
                Visit or Reach Out
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#2C1B12] tracking-tight">
                {BUSINESS_INFO.name}
              </h2>

              <dl className="mt-8 space-y-6 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="w-5 h-5 text-[#8C5913] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold text-[#664D3E]">Address</dt>
                    <dd className="mt-1 text-[#2C1B12] leading-relaxed">
                      215/2, Ground Floor, Behind HP Petrol Bunk, Varthur Main Road, Hobli, Varthur, Gunjur Village, Bengaluru, Karnataka 560087.
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone
                    className="w-5 h-5 text-[#8C5913] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold text-[#664D3E]">Phone</dt>
                    <dd className="mt-1">
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="text-base font-semibold text-[#2C1B12] hover:text-[#8C5913] transition-colors tabular-nums"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock
                    className="w-5 h-5 text-[#8C5913] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold text-[#664D3E]">
                      Listing Status
                    </dt>
                    <dd className="mt-1 text-[#2C1B12] font-medium">
                      {BUSINESS_INFO.openingStatusLabel}
                    </dd>
                    <p className="text-xs text-[#664D3E] mt-0.5">
                      {BUSINESS_INFO.openingStatusNote}
                    </p>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E4D7C8] grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#2C1B12] text-[#FAF6F0] text-sm font-semibold hover:bg-[#432B1E] transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                Call Now
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#1D7A46] text-[#FFFFFF] text-sm font-semibold hover:bg-[#166237] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                WhatsApp Us
              </a>
              <a
                href={BUSINESS_INFO.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sm:col-span-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[#CBB69D] bg-[#FFFDFA] text-[#2C1B12] text-sm font-semibold hover:bg-[#F2EAE0] transition-colors whitespace-nowrap"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                Get Directions
              </a>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="lg:col-span-7 rounded-xl overflow-hidden border border-[#E4D7C8] bg-[#EFE6DA] min-h-[340px] lg:min-h-[420px]">
            <iframe
              title="Map showing Bengaluru Local Bakery location in Varthur, Bengaluru"
              src={BUSINESS_INFO.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[340px] lg:min-h-[420px] border-0"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
