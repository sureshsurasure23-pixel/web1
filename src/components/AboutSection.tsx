import { Check } from 'lucide-react';
import { ABOUT_HIGHLIGHTS } from '../data/bakeryData';

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-20 lg:py-24 bg-[#2C1B12] text-[#FAF6F0]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold text-[#E5B567] tracking-wide mb-2">
              About Us
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF6F0] tracking-tight">
              Welcome to Bengaluru Local Bakery
            </h2>
            <p className="mt-5 text-base sm:text-lg text-[#E8DDD1] leading-relaxed max-w-2xl">
              Discover delicious vegetarian bakery products and snacks at Bengaluru Local Bakery. From soft cream buns and crispy samosas to fresh bread, cookies and savoury treats, we bring you affordable bakery favourites in Varthur, Bengaluru.
            </p>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-[#FAF6F0]/15 lg:pl-10">
            <h3 className="text-sm font-semibold text-[#E5B567] mb-5">
              What You Can Expect
            </h3>
            <ul className="space-y-4">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-base text-[#FAF6F0]"
                >
                  <span className="w-6 h-6 rounded-full bg-[#C2852C]/25 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 text-[#E5B567]" aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
