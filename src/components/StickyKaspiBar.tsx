import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Locale } from '../data/content';
import { KaspiButton } from './KaspiButton';

interface StickyKaspiBarProps {
  price: string;
  priceNote: string;
  stickyPriceNote: string;
  buttonLabel: string;
  locale: Locale;
}

export function StickyKaspiBar({
  price,
  priceNote,
  stickyPriceNote,
  buttonLabel,
  locale,
}: StickyKaspiBarProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const pastHeroTop = scrollY > 260;

      const finalSection = document.getElementById('buy');
      let nearFinalCta = false;
      if (finalSection) {
        const rect = finalSection.getBoundingClientRect();
        nearFinalCta = rect.top < window.innerHeight - 80;
      }

      setIsVisible(pastHeroTop && !nearFinalCta);
    };

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    window.addEventListener('resize', updateVisibility, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateVisibility);
      window.removeEventListener('resize', updateVisibility);
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          role="region"
          aria-label={buttonLabel}
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-0 inset-x-0 z-40 border-t border-[#DCE2DD] bg-[#FAF9F6]/96 backdrop-blur-md shadow-[0_-4px_18px_rgba(24,29,27,0.08)]"
        >
          <div className="max-w-[1200px] mx-auto px-3 sm:px-6 py-2 flex items-center justify-between gap-2 sm:gap-4">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <span className="inline-flex items-center rounded-lg border border-[#CFE0D7] bg-[#EAF3EF] px-2.5 py-1 font-mono-tabular text-sm sm:text-base font-extrabold text-[#1B6B50] leading-none shrink-0">
                {price}
              </span>

              <span className="sm:hidden text-[11px] font-medium text-[#46504C] truncate">
                {stickyPriceNote}
              </span>
              <span className="hidden sm:inline text-xs sm:text-sm font-medium text-[#46504C] truncate">
                {priceNote}
              </span>
            </div>

            <KaspiButton label={buttonLabel} locale={locale} size="sm" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
