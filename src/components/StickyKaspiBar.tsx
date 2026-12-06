import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Timer } from 'lucide-react';
import { KaspiButton } from './KaspiButton';

interface StickyKaspiBarProps {
  formatted: string;
  isExpired: boolean;
  activeLabel: string;
  expiredLabel: string;
  buttonLabel: string;
}

export function StickyKaspiBar({
  formatted,
  isExpired,
  activeLabel,
  expiredLabel,
  buttonLabel,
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
          className="fixed bottom-0 inset-x-0 z-40 border-t border-[#DCE3E8] bg-[#FDFCFB]/95 backdrop-blur-md shadow-[0_-4px_18px_rgba(28,36,43,0.08)]"
        >
          <div className="max-w-[1200px] mx-auto px-3 sm:px-6 py-2 flex items-center justify-between gap-2 sm:gap-3">
            <div className="flex items-center gap-2 min-w-0">
              <div
                className={`inline-flex items-center gap-1.5 rounded-lg px-2 sm:px-2.5 py-1 shrink-0 ${
                  isExpired
                    ? 'bg-[#EAEFF2] text-[#45515C]'
                    : 'bg-[#FFF0EE] text-[#D93829] border border-[#F14635]/25'
                }`}
              >
                <Timer className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="font-mono-tabular text-xs sm:text-sm font-bold leading-none">
                  {formatted}
                </span>
              </div>

              <span className="hidden sm:inline text-xs sm:text-sm font-medium text-[#1C242B] truncate">
                {isExpired ? expiredLabel : activeLabel}
              </span>
            </div>

            <KaspiButton label={buttonLabel} size="sm" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
