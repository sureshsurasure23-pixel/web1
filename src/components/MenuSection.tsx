import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategory,
  buildWhatsAppUrl,
} from '../data/bakeryData';
import { filterMenuByCategory } from '../utils/bookingLogic';
import { BakeryCardArt } from './BakeryCardArt';

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleItems = filterMenuByCategory(activeCategory, MENU_ITEMS);

  return (
    <section id="menu" className="py-20 lg:py-24 bg-[#FAF6F0]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E4D7C8]">
          <div className="max-w-xl">
            <p className="text-xs font-semibold text-[#8C5913] tracking-wide mb-2">
              Bakery Selection
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#2C1B12] tracking-tight">
              Fresh Vegetarian Favourites
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#664D3E] leading-relaxed">
              Browse our confirmed bakery items below. For current rates and fresh batch availability, reach out to us directly.
            </p>
          </div>

          {/* Interactive category filter controls */}
          <div
            role="tablist"
            aria-label="Filter bakery menu by category"
            className="flex flex-wrap items-center gap-1.5 bg-[#F2EAE0] p-1 rounded-lg border border-[#E4D7C8]/80"
          >
            {MENU_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C2852C] ${
                    isSelected
                      ? 'bg-[#2C1B12] text-[#FAF6F0]'
                      : 'text-[#664D3E] hover:text-[#2C1B12] hover:bg-[#FAF6F0]/70'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        <div
          data-testid="menu-grid"
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7"
        >
          {visibleItems.map((item) => {
            const hasWorkingImage = Boolean(item.image) && !failedImages[item.id];
            const enquireUrl = buildWhatsAppUrl(
              `Hello Bengaluru Local Bakery! I would like to enquire about ${item.name}. Please share today's availability and price.`,
            );

            return (
              <article
                key={item.id}
                className="group bg-[#FFFDFA] border border-[#E4D7C8] rounded-xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFE6DA] border-b border-[#E4D7C8]/70">
                  {hasWorkingImage ? (
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <BakeryCardArt
                      variant={item.artVariant || 'cookies'}
                      label={item.name}
                    />
                  )}
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <p className="text-xs text-[#8C5913] font-medium">
                    {item.category}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-semibold text-[#2C1B12]">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#664D3E] leading-relaxed flex-1">
                    {item.description}
                  </p>

                  <div className="mt-5 pt-4 border-t border-[#E4D7C8]/80 flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-[#2C1B12]">
                      {item.priceLabel}
                    </span>
                    <a
                      href={enquireUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D7A46] hover:text-[#166237] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D7A46]"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      Enquire
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-8 text-xs text-[#664D3E]">
          Showing {visibleItems.length} of {MENU_ITEMS.length} confirmed bakery items. No online payment required — enquire on WhatsApp or call us for prices.
        </p>
      </div>
    </section>
  );
}
