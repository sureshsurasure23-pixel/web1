import { ArrowRight, MessageCircle, Star } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/bakeryData';

export function Hero() {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <section id="top" className="relative bg-[#20130C] text-[#FAF6F0]">
      {/* Full-width Hero Media with measured contrast scrim */}
      <div className="relative min-h-[540px] lg:min-h-[600px] flex items-center overflow-hidden">
        <img
          src={BUSINESS_INFO.heroImage}
          alt="Freshly baked plain bread loaf, soft cream buns, butter cookies, and crispy golden samosas at Bengaluru Local Bakery"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1A0F09]/92 via-[#20130C]/78 to-[#20130C]/35"
        />

        <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8 py-20 lg:py-24">
          <div className="max-w-2xl animate-fade-rise">
            <p className="text-sm font-medium text-[#E5B567] mb-4 tracking-wide flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span>Varthur, Bengaluru</span>
              <span aria-hidden="true" className="opacity-60">·</span>
              <span>{BUSINESS_INFO.category}</span>
              <span aria-hidden="true" className="hidden sm:inline opacity-60">·</span>
              <span className="w-full sm:w-auto text-[#F0C882] sm:text-[#E5B567]">
                {BUSINESS_INFO.openingStatusLabel}
              </span>
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold leading-[1.08] tracking-tight text-[#FAF6F0]">
              Freshly Baked Happiness, Every Day!
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#EAE0D5] leading-relaxed max-w-xl">
              Discover delicious vegetarian bakery treats, freshly prepared with love at Bengaluru Local Bakery.
            </p>

            <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
              <a
                href="#menu"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#C2852C] text-[#FFFFFF] text-sm font-semibold hover:bg-[#A86F1F] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B567]"
              >
                Explore Our Menu
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#FAF6F0]/12 border border-[#FAF6F0]/35 text-[#FAF6F0] text-sm font-semibold hover:bg-[#FAF6F0]/22 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B567]"
              >
                <MessageCircle className="w-4 h-4" />
                Order on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 4-column business highlights strip below the hero */}
      <div className="bg-[#2C1B12] border-t border-[#FAF6F0]/10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-5 sm:py-6">
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-y-4 gap-x-6 sm:gap-x-8">
            <div className="flex flex-col">
              <dt className="text-xs text-[#D6C5B4]">Google Rating</dt>
              <dd className="mt-0.5 sm:mt-1 flex items-center gap-1.5 text-base sm:text-lg font-semibold text-[#FAF6F0] tabular-nums">
                <Star className="w-4 h-4 fill-[#E5B567] text-[#E5B567] shrink-0" aria-hidden="true" />
                <span>{BUSINESS_INFO.googleRating}/5</span>
              </dd>
            </div>
            <div className="flex flex-col">
              <dt className="text-xs text-[#D6C5B4]">Google Reviews</dt>
              <dd className="mt-0.5 sm:mt-1 text-base sm:text-lg font-semibold text-[#FAF6F0] tabular-nums">
                {BUSINESS_INFO.totalReviews} Reviews
              </dd>
            </div>
            <div className="flex flex-col">
              <dt className="text-xs text-[#D6C5B4]">Kitchen Focus</dt>
              <dd className="mt-0.5 sm:mt-1 text-base sm:text-lg font-semibold text-[#FAF6F0]">
                Vegetarian
              </dd>
            </div>
            <div className="flex flex-col">
              <dt className="text-xs text-[#D6C5B4]">Price Range</dt>
              <dd className="mt-0.5 sm:mt-1 text-base sm:text-lg font-semibold text-[#FAF6F0] tabular-nums">
                ₹1–200 <span className="hidden sm:inline font-normal text-sm text-[#D6C5B4]">/ person</span>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
