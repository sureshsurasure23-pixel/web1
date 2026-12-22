import { ExternalLink, Star } from 'lucide-react';
import { BUSINESS_INFO, REVIEW_HIGHLIGHTS } from '../data/bakeryData';

export function ReviewsSection() {
  return (
    <section id="reviews" className="py-20 lg:py-24 bg-[#FAF6F0]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E4D7C8]">
          <div>
            <p className="text-xs font-semibold text-[#8C5913] tracking-wide mb-2">
              Google Reviews
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#2C1B12] tracking-tight">
              What Customers Share
            </h2>
            <div className="mt-3 flex items-center gap-3 text-sm text-[#664D3E]">
              <span className="inline-flex items-center gap-1" aria-label="4.5 out of 5 stars">
                {[0, 1, 2, 3].map((i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-[#C2852C] text-[#C2852C]"
                    aria-hidden="true"
                  />
                ))}
                <Star
                  className="w-4 h-4 fill-[#C2852C]/50 text-[#C2852C]"
                  aria-hidden="true"
                />
              </span>
              <span className="font-semibold text-[#2C1B12] tabular-nums">
                {BUSINESS_INFO.googleRating}/5 stars
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {BUSINESS_INFO.totalReviews} Google Reviews
              </span>
            </div>
          </div>

          <a
            href={BUSINESS_INFO.mapsSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-[#2C1B12] text-sm font-semibold text-[#2C1B12] hover:bg-[#2C1B12] hover:text-[#FAF6F0] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            Read More Google Reviews
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEW_HIGHLIGHTS.map((review) => (
            <figure
              key={review.id}
              className="bg-[#FFFDFA] border border-[#E4D7C8] rounded-xl p-6 flex flex-col justify-between"
            >
              <blockquote className="font-display text-lg text-[#2C1B12] leading-relaxed">
                &ldquo;{review.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 pt-4 border-t border-[#E4D7C8]/70 text-xs text-[#664D3E]">
                Customer review highlight
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
