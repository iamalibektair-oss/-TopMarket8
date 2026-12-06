import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  ArrowUpRight,
  BadgeCheck,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Clock,
  CreditCard,
  Crosshair,
  Droplets,
  Feather,
  Flame,
  Globe,
  HeartHandshake,
  HeartPulse,
  HelpCircle,
  Instagram,
  Layers,
  Leaf,
  RotateCw,
  ScanLine,
  ShieldPlus,
  Snowflake,
  Sprout,
  Star,
  TrendingDown,
  Truck,
  UserCheck,
} from 'lucide-react';
import {
  AudienceCard,
  ComfortFeature,
  CONTENT,
  INSTAGRAM_URL,
  PRODUCT_IMAGES,
} from './data/content';
import { useLocale } from './hooks/useLocale';
import {
  buildMobzioUrl,
  handleMobzioClick,
  persistTrackingParams,
} from './utils/tracking';
import { KaspiButton, KaspiPlaque } from './components/KaspiButton';
import { StickyKaspiBar } from './components/StickyKaspiBar';
import { ClinicalImage } from './components/ClinicalImage';

function renderAudienceIcon(name: AudienceCard['iconName']) {
  const iconClass = 'h-5 w-5 text-[#1B6B50] shrink-0';
  switch (name) {
    case 'hairline':
      return <UserCheck className={iconClass} aria-hidden="true" />;
    case 'parting':
      return <ScanLine className={iconClass} aria-hidden="true" />;
    case 'stress':
      return <HeartPulse className={iconClass} aria-hidden="true" />;
    case 'breakage':
      return <Feather className={iconClass} aria-hidden="true" />;
    case 'early':
      return <ShieldPlus className={iconClass} aria-hidden="true" />;
  }
}

function renderComfortIcon(name: ComfortFeature['iconName']) {
  const iconClass = 'h-5 w-5 text-[#1B6B50] shrink-0';
  switch (name) {
    case 'droplets':
      return <Droplets className={iconClass} aria-hidden="true" />;
    case 'target':
      return <Crosshair className={iconClass} aria-hidden="true" />;
    case 'luggage':
      return <Briefcase className={iconClass} aria-hidden="true" />;
    case 'clock':
      return <Clock className={iconClass} aria-hidden="true" />;
  }
}

export default function App() {
  const { locale, setLocale } = useLocale();
  const [activeGalleryIdx, setActiveGalleryIdx] = useState<number>(0);
  const [rollerPhotoMode, setRollerPhotoMode] = useState<'box' | 'white'>('box');
  const [openFaqId, setOpenFaqId] = useState<string>('faq-1');

  const t = CONTENT[locale];
  const activeGalleryItem = t.hero.gallery[activeGalleryIdx] ?? t.hero.gallery[0];
  const footerKaspiHref = buildMobzioUrl(locale);

  useEffect(() => {
    persistTrackingParams();
  }, []);

  useEffect(() => {
    document.title = t.metaTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', t.metaDescription);
    }
  }, [t.metaTitle, t.metaDescription]);

  const bulletIcons = [Leaf, Snowflake, Droplets, Sprout];
  const trustIcons = [CreditCard, Truck, BadgeCheck];
  const statIcons = [TrendingDown, Sprout, Layers, Clock];
  const stepIcons = [Droplets, RotateCw, CheckCircle2];
  const extractIcons = [Sprout, Leaf, Flame, HeartHandshake];

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF9F6] text-[#181D1B]">
        {/* Sticky Top Bar — 3 clean zones */}
        <header className="sticky top-0 z-50 border-b border-[#E5E7E3] bg-[#FFFFFF]/92 backdrop-blur-md">
          <div className="max-w-[1200px] mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4 md:gap-8">
            {/* Zone 1: Store Wordmark */}
            <a
              href="#top"
              className="text-base sm:text-xl font-extrabold tracking-[-0.03em] text-[#181D1B] whitespace-nowrap shrink-0"
            >
              {t.storeName}
            </a>

            {/* Zone 2: 4 concise single-line nav links */}
            <nav
              aria-label={t.nav.ariaLabel}
              className="hidden md:flex items-center gap-6 text-sm font-medium text-[#46504C]"
            >
              <a
                href="#results"
                className="hover:text-[#181D1B] transition-colors whitespace-nowrap shrink-0"
              >
                {t.nav.results}
              </a>
              <a
                href="#specs"
                className="hover:text-[#181D1B] transition-colors whitespace-nowrap shrink-0"
              >
                {t.nav.specs}
              </a>
              <a
                href="#reviews"
                className="hover:text-[#181D1B] transition-colors whitespace-nowrap shrink-0"
              >
                {t.nav.reviews}
              </a>
              <a
                href="#faq"
                className="hover:text-[#181D1B] transition-colors whitespace-nowrap shrink-0"
              >
                {t.nav.faq}
              </a>
            </nav>

            {/* Zone 3: Prominent Capsule Language Switcher + Kaspi CTA */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <div
                role="group"
                aria-label={t.langSwitcherAria}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE2DD] bg-[#F2F4F1] pl-2.5 sm:pl-3 pr-1 py-1 shadow-xs"
              >
                <Globe className="h-4 w-4 text-[#181D1B] shrink-0" aria-hidden="true" />
                <button
                  type="button"
                  aria-pressed={locale === 'kk'}
                  onClick={() => setLocale('kk')}
                  className={`min-h-[34px] px-3 sm:px-3.5 py-1 text-xs sm:text-[13px] font-bold tracking-[0.02em] rounded-full border transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    locale === 'kk'
                      ? 'bg-[#1F2421] text-[#FAF9F6] border-[#1F2421] shadow-xs'
                      : 'bg-white text-[#181D1B] border-[#C5CCC7] hover:border-[#1F2421]/60 hover:bg-[#FAF9F6]'
                  }`}
                >
                  ҚАЗ
                </button>
                <button
                  type="button"
                  aria-pressed={locale === 'ru'}
                  onClick={() => setLocale('ru')}
                  className={`min-h-[34px] px-3 sm:px-3.5 py-1 text-xs sm:text-[13px] font-bold tracking-[0.02em] rounded-full border transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    locale === 'ru'
                      ? 'bg-[#1F2421] text-[#FAF9F6] border-[#1F2421] shadow-xs'
                      : 'bg-white text-[#181D1B] border-[#C5CCC7] hover:border-[#1F2421]/60 hover:bg-[#FAF9F6]'
                  }`}
                >
                  РУС
                </button>
              </div>

              <div className="hidden sm:block">
                <KaspiButton label={t.cta.buyKaspi} locale={locale} size="sm" />
              </div>
            </div>
          </div>
        </header>

        <main id="top">
          {/* 1. Hero Section — Clean Milk-Ivory Canvas + High-Contrast Typography */}
          <section className="bg-[#FAF9F6]">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-4 pb-10 sm:pt-12 sm:pb-16">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-x-10 lg:gap-y-5 items-start">
                {/* Row 1 Left: High-Contrast Headline + Botanical Accent */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="order-1 lg:order-none lg:col-span-7 lg:col-start-1 lg:row-start-1 space-y-2.5 sm:space-y-4"
                >
                  <h1 className="text-[1.45rem] sm:text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.15] sm:leading-[1.12] tracking-[-0.025em] text-[#181D1B]">
                    {t.hero.headlinePrefix}
                    <span className="text-[#1B6B50]">{t.hero.headlineAccent}</span>
                    {t.hero.headlineSuffix}
                  </h1>

                  <p className="text-[13px] sm:text-lg leading-snug sm:leading-relaxed text-[#424B47] max-w-2xl">
                    {t.hero.subheadline}
                  </p>
                </motion.div>

                {/* Right Column (Mobile Order 2): Warm Sand-to-Sage Product Showcase */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="order-2 lg:order-none lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-3 flex w-full"
                >
                  <div className="w-full rounded-2xl overflow-hidden border border-[#D8E0DA] bg-white shadow-sm flex flex-col">
                    <div className="relative h-[205px] sm:h-[360px] lg:min-h-[390px] bg-gradient-to-br from-[#F3EFE6] via-[#EFEFEA] to-[#E7EFEA] overflow-hidden flex items-center justify-center p-3 sm:p-4">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeGalleryItem.id}
                          initial={{ opacity: 0, scale: 0.97 }}
                          animate={{
                            opacity: 1,
                            scale: 1,
                            y: activeGalleryIdx === 0 ? [0, -8, 0] : 0,
                          }}
                          exit={{ opacity: 0 }}
                          transition={
                            activeGalleryIdx === 0
                              ? {
                                  opacity: { duration: 0.25 },
                                  scale: { duration: 0.3 },
                                  y: {
                                    duration: 3.8,
                                    repeat: Infinity,
                                    ease: 'easeInOut',
                                  },
                                }
                              : { duration: 0.25 }
                          }
                          className="w-full h-full flex items-center justify-center"
                        >
                          <ClinicalImage
                            src={activeGalleryItem.image}
                            alt={activeGalleryItem.caption}
                            fallbackTitle={t.storeName}
                            priority
                            className="w-full h-full max-h-[178px] sm:max-h-[340px] object-contain rounded-xl drop-shadow-[0_14px_24px_rgba(24,29,27,0.14)]"
                          />
                        </motion.div>
                      </AnimatePresence>

                      {/* 3 Short Characteristic Callouts in Emerald-Sage Palette */}
                      {t.hero.shortSpecs[0] && (
                        <motion.div
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.4, delay: 0.2 }}
                          className="absolute top-2.5 left-2.5 sm:top-3.5 sm:left-3.5 rounded-xl border border-[#CFE0D7] bg-[#EAF3EF]/95 backdrop-blur-xs px-2.5 py-1.5 sm:px-3 sm:py-2 shadow-xs"
                        >
                          <div className="font-mono-tabular text-xs sm:text-sm font-bold text-[#1B6B50] leading-tight">
                            {t.hero.shortSpecs[0].value}
                          </div>
                          <div className="text-[10px] sm:text-[11px] font-medium text-[#2F4A3F]">
                            {t.hero.shortSpecs[0].label}
                          </div>
                        </motion.div>
                      )}

                      {t.hero.shortSpecs[1] && (
                        <motion.div
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.4, delay: 0.28 }}
                          className="absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 rounded-xl border border-[#CFE0D7] bg-[#EAF3EF]/95 backdrop-blur-xs px-2.5 py-1.5 sm:px-3 sm:py-2 shadow-xs text-right"
                        >
                          <div className="font-mono-tabular text-xs sm:text-sm font-bold text-[#1B6B50] leading-tight">
                            {t.hero.shortSpecs[1].value}
                          </div>
                          <div className="text-[10px] sm:text-[11px] font-medium text-[#2F4A3F]">
                            {t.hero.shortSpecs[1].label}
                          </div>
                        </motion.div>
                      )}

                      {t.hero.shortSpecs[2] && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.4, delay: 0.36 }}
                          className="hidden sm:block absolute bottom-3.5 right-3.5 rounded-xl border border-[#CFE0D7] bg-[#EAF3EF]/95 backdrop-blur-xs px-3 py-2 shadow-xs text-right"
                        >
                          <div className="font-mono-tabular text-xs font-bold text-[#1B6B50] leading-tight">
                            {t.hero.shortSpecs[2].value}
                          </div>
                          <div className="text-[11px] font-medium text-[#2F4A3F]">
                            {t.hero.shortSpecs[2].label}
                          </div>
                        </motion.div>
                      )}
                    </div>

                    {/* Thumbnail Photo Switcher */}
                    <div className="p-2 sm:p-3 bg-[#FAF9F6] border-t border-[#E5E8E4] grid grid-cols-4 gap-1.5 sm:gap-2">
                      {t.hero.gallery.map((item, idx) => {
                        const isActive = idx === activeGalleryIdx;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setActiveGalleryIdx(idx)}
                            className={`rounded-lg overflow-hidden border text-left transition-all cursor-pointer ${
                              isActive
                                ? 'border-[#1B6B50] ring-1 ring-[#1B6B50] bg-white'
                                : 'border-[#DCE2DD] bg-white/90 opacity-85 hover:opacity-100'
                            }`}
                          >
                            <div className="aspect-[5/4] sm:aspect-square w-full bg-[#F3EFE6]/50 overflow-hidden">
                              <ClinicalImage
                                src={item.image}
                                alt={item.label}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <span className="hidden sm:block px-1.5 py-1 text-[10px] font-semibold text-[#181D1B] truncate">
                              {item.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="hidden sm:flex items-center justify-between gap-4 px-5 py-3.5 border-t border-[#E5E8E4] bg-white">
                      <div className="space-y-1 min-w-0">
                        <p className="font-mono-tabular text-xs sm:text-sm font-semibold text-[#1B6B50]">
                          {t.hero.productSpecs}
                        </p>
                        <p className="text-xs text-[#46504C] truncate">{activeGalleryItem.caption}</p>
                      </div>
                      <span className="font-mono-tabular text-lg font-extrabold text-[#181D1B] shrink-0">
                        {t.cta.price}
                      </span>
                    </div>
                  </div>
                </motion.div>

                {/* Row 3 Left (Mobile Order 3): Price Block + CTA + Trust Triggers */}
                <div className="order-3 lg:order-none lg:col-span-7 lg:col-start-1 lg:row-start-3 flex flex-col gap-3 sm:gap-4">
                  <div className="rounded-xl border border-[#DCE2DD] bg-white px-3.5 py-2.5 sm:px-5 sm:py-3.5 shadow-2xs flex flex-wrap items-center justify-between gap-2.5 sm:gap-4">
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                      <span className="font-mono-tabular text-[1.4rem] sm:text-[1.85rem] font-extrabold tracking-tight text-[#181D1B] leading-none">
                        {t.cta.price}
                      </span>
                      <span className="text-xs sm:text-sm font-medium text-[#46504C]">
                        {t.cta.priceNote}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#CFE0D7] bg-[#EAF3EF] px-2.5 py-1 text-[11px] sm:text-xs font-semibold text-[#1B6B50] shrink-0">
                      <BadgeCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{t.storeName}</span>
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                      <KaspiButton
                        label={t.cta.buyKaspi}
                        locale={locale}
                        size="xl"
                        fullWidth
                        pulse
                        className="sm:w-auto"
                      />
                      <div className="hidden sm:flex items-center gap-2 text-xs sm:text-sm text-[#424B47]">
                        <BadgeCheck className="h-4 w-4 text-[#1B6B50] shrink-0" aria-hidden="true" />
                        <span>{t.cta.kaspiSubtitle}</span>
                      </div>
                    </div>

                    <p className="flex items-start gap-2 rounded-lg border border-[#DCE2DD] bg-white/85 px-3 py-2 text-xs leading-relaxed text-[#46504C]">
                      <BadgeCheck className="mt-0.5 h-3.5 w-3.5 text-[#1B6B50] shrink-0" aria-hidden="true" />
                      <span>{t.cta.sellerHint}</span>
                    </p>

                    {/* 3 Short Trust Triggers */}
                    <div className="grid grid-cols-1 min-[400px]:grid-cols-3 gap-2 pt-0.5">
                      {t.hero.trustTriggers.map((trigger, idx) => {
                        const TrustIcon = trustIcons[idx] ?? BadgeCheck;
                        const isKaspiTrigger = trigger.toLowerCase().includes('kaspi');
                        return (
                          <div
                            key={trigger}
                            className="flex items-center gap-2 rounded-lg border border-[#DCE2DD] bg-white px-2.5 py-2 text-[11px] sm:text-xs font-semibold text-[#181D1B] shadow-2xs"
                          >
                            <span
                              className={`inline-flex h-5 w-5 items-center justify-center rounded-md shrink-0 ${
                                isKaspiTrigger
                                  ? 'bg-[#FFF0EE] text-[#F14635]'
                                  : 'bg-[#EAF3EF] text-[#1B6B50]'
                              }`}
                            >
                              <TrustIcon className="h-3.5 w-3.5" aria-hidden="true" />
                            </span>
                            <span className="leading-tight">{trigger}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Row 2 Left (Mobile Order 4): 4 Benefits List */}
                <ul className="order-4 lg:order-none lg:col-span-7 lg:col-start-1 lg:row-start-2 space-y-2.5 pt-1 lg:pt-0">
                  {t.hero.bullets.map((bullet, idx) => {
                    const BulletIcon = bulletIcons[idx] ?? CheckCircle2;
                    return (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm sm:text-[15px] leading-snug text-[#181D1B]"
                      >
                        <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#EAF3EF] text-[#1B6B50] shrink-0">
                          <BulletIcon className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span className="pt-0.5">{bullet}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </section>

          {/* 2. More Results: Before / After + Week-by-Week Stats */}
          <section
            id="results"
            className="border-t border-[#E5E7E3] bg-white py-14 sm:py-20"
          >
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-10">
              <div className="space-y-2.5 max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#1B6B50]">
                  <Sprout className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.beforeAfter.sectionKicker}</span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-bold tracking-[-0.02em] text-[#181D1B]">
                  {t.beforeAfter.sectionTitle}
                </h2>
                <p className="text-sm sm:text-base text-[#46504C] leading-relaxed">
                  {t.beforeAfter.sectionSubtitle}
                </p>
              </div>

              {/* 4 Concrete Result Metrics Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {t.beforeAfter.resultStats.map((stat, idx) => {
                  const StatIcon = statIcons[idx] ?? Sprout;
                  return (
                    <motion.div
                      key={stat.value}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.35, delay: idx * 0.06 }}
                      className="rounded-xl border border-[#DCE2DD] bg-[#FAF9F6] p-5 space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-tabular text-lg font-bold text-[#1B6B50]">
                          {stat.value}
                        </span>
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#EAF3EF] text-[#1B6B50]">
                          <StatIcon className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-[#181D1B]">{stat.title}</h3>
                      <p className="text-sm text-[#46504C] leading-relaxed">{stat.detail}</p>
                    </motion.div>
                  );
                })}
              </div>

              {/* Side-by-Side Before / After Comparison Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                {t.beforeAfter.cases.map((item, idx) => (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.35, delay: idx * 0.08 }}
                    className="rounded-2xl overflow-hidden border border-[#DCE2E7] bg-[#F8F9FA] flex flex-col"
                  >
                    <div className="px-5 py-3 border-b border-[#DCE2E7] bg-[#F4F7F9] flex items-center justify-between gap-2">
                      <span className="text-xs sm:text-sm font-bold text-[#1C242B]">
                        {item.tabLabel}
                      </span>
                      <span className="text-xs font-semibold text-[#3B6E5C]">
                        {item.resultBadge}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 border-b border-[#DCE2E7] bg-white text-xs sm:text-sm font-semibold">
                      <div className="px-4 py-2.5 text-[#55616D] border-r border-[#DCE2E7]">
                        {item.beforeLabel}
                      </div>
                      <div className="px-4 py-2.5 text-[#1F4E3D]">
                        {item.afterLabel}
                      </div>
                    </div>
                    <div className="relative aspect-[4/3] w-full bg-[#E8ECEF]">
                      <ClinicalImage
                        src={item.image}
                        alt={item.imageAlt}
                        fallbackTitle={item.title}
                        className="w-full h-full object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-y-0 left-1/2 w-px bg-white/90"
                      />
                    </div>
                    <div className="p-5 sm:p-6 bg-white border-t border-[#DCE2E7] space-y-2 flex-1 flex flex-col justify-between">
                      <div className="space-y-2">
                        <h3 className="text-lg font-bold text-[#1C242B]">
                          {item.title}
                        </h3>
                        <p className="text-sm text-[#45515C] leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                      <p className="text-xs font-semibold text-[#3B6E5C] pt-2">
                        {item.expectedDynamics}
                      </p>
                    </div>
                  </motion.article>
                ))}
              </div>

              {/* 3-Stage Progression Timeline */}
              <div className="rounded-2xl border border-[#DCE2E7] bg-[#F8F9FA] p-6 sm:p-7 space-y-5">
                <h3 className="text-lg sm:text-xl font-bold text-[#1C242B]">
                  {t.beforeAfter.timelineTitle}
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {t.beforeAfter.timeline.map((step, index) => (
                    <div
                      key={step.period}
                      className={`${
                        index > 0 ? 'md:border-l md:border-[#DCE2E7] md:pl-6' : ''
                      } space-y-1.5`}
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="font-semibold text-base text-[#1C242B]">
                          {step.stage}
                        </span>
                        <span className="font-mono-tabular text-xs font-semibold text-[#1F4E3D] shrink-0">
                          {step.period}
                        </span>
                      </div>
                      <p className="text-sm text-[#4B5864] leading-relaxed">
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Large Kaspi Plaque 1 */}
              <KaspiPlaque
                title={t.beforeAfter.ctaPrompt}
                subtitle={t.cta.plaqueSub}
                price={t.cta.price}
                buttonLabel={t.cta.buyKaspi}
                locale={locale}
              />
            </div>
          </section>

          {/* 3. Recognize Yourself / Audience */}
          <section id="audience" className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-8">
            <div className="space-y-2.5 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#3B6E5C]">
                <UserCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.audience.sectionKicker}</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-[-0.02em] text-[#1C242B]">
                {t.audience.sectionTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#4B5864] leading-relaxed">
                {t.audience.sectionSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {t.audience.cards.map((card, idx) => (
                <motion.article
                  key={card.index}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -4, scale: 1.01 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.35,
                    delay: idx * 0.05,
                    y: { type: 'spring', stiffness: 360, damping: 24 },
                    scale: { type: 'spring', stiffness: 360, damping: 24 },
                  }}
                  className="rounded-2xl border border-[#DCE2DD] bg-white p-6 flex flex-col justify-between gap-4 hover:border-[#1B6B50]/45 hover:shadow-md transition-colors duration-200"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF3EF]">
                        {renderAudienceIcon(card.iconName)}
                      </span>
                      <span className="font-mono-tabular text-xs font-bold text-[#1B6B50]">
                        {card.index}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-[#181D1B] leading-snug">
                      {card.title}
                    </h3>
                    <p className="text-sm text-[#46504C] leading-relaxed">
                      {card.symptom}
                    </p>
                  </div>
                  <p className="pt-4 border-t border-[#ECEFE9] text-xs sm:text-sm font-medium text-[#1B6B50] leading-relaxed">
                    {card.mechanism}
                  </p>
                </motion.article>
              ))}

              {/* 6th Balanced Store CTA Card */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4, scale: 1.01 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.35,
                  delay: 0.25,
                  y: { type: 'spring', stiffness: 360, damping: 24 },
                  scale: { type: 'spring', stiffness: 360, damping: 24 },
                }}
                className="rounded-2xl border border-[#3B6E5C]/25 bg-[#1F4E3D] text-white p-6 flex flex-col justify-between gap-5 hover:shadow-md"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono-tabular text-xs font-semibold text-[#B9DFD0]">
                      {t.hero.productSpecs}
                    </p>
                    <span className="font-mono-tabular text-base font-extrabold text-white shrink-0">
                      {t.cta.price}
                    </span>
                  </div>
                  <p className="text-base sm:text-lg font-bold text-white leading-snug">
                    {t.audience.ctaPrompt}
                  </p>
                </div>
                <KaspiButton label={t.cta.buyKaspi} locale={locale} size="lg" fullWidth />
              </motion.div>
            </div>
          </section>

          {/* 4. 3D Roller Technology & 3 Easy Steps */}
          <section
            id="roller"
            className="border-t border-[#E4E8EC] bg-[#FDFCFB] py-14 sm:py-20"
          >
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-10">
              <div className="space-y-2.5 max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#1F4E3D]">
                  <Snowflake className="h-4 w-4 text-[#2A7296] shrink-0" aria-hidden="true" />
                  <span>{t.roller.sectionKicker}</span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-bold tracking-[-0.02em] text-[#1C242B]">
                  {t.roller.sectionTitle}
                </h2>
                <p className="text-sm sm:text-base text-[#4B5864] leading-relaxed">
                  {t.roller.sectionSubtitle}
                </p>
              </div>

              {/* Cooling Icy-Blue #E6F2F8 Showcase with Real Roller Photos */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch rounded-2xl border border-[#CBE0EC] bg-[#E6F2F8] overflow-hidden">
                <div className="lg:col-span-6 flex flex-col bg-white">
                  <div className="relative flex-1 min-h-[280px] sm:min-h-[360px] bg-white">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={rollerPhotoMode}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="w-full h-full"
                      >
                        <ClinicalImage
                          src={
                            rollerPhotoMode === 'box'
                              ? PRODUCT_IMAGES.rollerOnBox
                              : PRODUCT_IMAGES.rollerWhiteStudio
                          }
                          alt={t.roller.sectionTitle}
                          fallbackTitle={t.roller.sectionTitle}
                          className="w-full h-full object-cover"
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>
                  <div className="px-4 py-2.5 border-t border-[#DCE6EC] bg-[#F4F9FC] flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[#37515E]">
                      3D-роллер 360°
                    </span>
                    <div className="inline-flex gap-1">
                      <button
                        type="button"
                        onClick={() => setRollerPhotoMode('box')}
                        className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                          rollerPhotoMode === 'box'
                            ? 'bg-[#1F4E3D] text-white'
                            : 'bg-white text-[#37515E] border border-[#CBE0EC]'
                        }`}
                      >
                        1
                      </button>
                      <button
                        type="button"
                        onClick={() => setRollerPhotoMode('white')}
                        className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                          rollerPhotoMode === 'white'
                            ? 'bg-[#1F4E3D] text-white'
                            : 'bg-white text-[#37515E] border border-[#CBE0EC]'
                        }`}
                      >
                        2
                      </button>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#184E68]">
                      <Snowflake className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{t.roller.coolingNote}</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#1C242B]">
                      {t.roller.rollerHighlightTitle}
                    </h3>
                    <p className="text-sm sm:text-base text-[#2F414B] leading-relaxed">
                      {t.roller.rollerHighlightBody}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#C4DCE9]">
                    {t.roller.rollerMetrics.map((metric) => (
                      <div key={metric.value} className="space-y-0.5">
                        <div className="font-mono-tabular text-2xl sm:text-3xl font-bold text-[#1F4E3D]">
                          {metric.value}
                        </div>
                        <div className="text-xs sm:text-sm text-[#354B56] leading-snug">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* 3 Simple Steps for Everyday Clients */}
              <div className="space-y-4">
                <h3 className="text-lg sm:text-xl font-bold text-[#1C242B]">
                  {t.roller.usageTitle}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {t.roller.usageSteps.map((step, idx) => {
                    const StepIcon = stepIcons[idx] ?? CheckCircle2;
                    return (
                      <motion.div
                        key={step.step}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.35, delay: idx * 0.07 }}
                        className="rounded-xl border border-[#DCE2DD] bg-[#FAF9F6] p-5 space-y-2.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="inline-flex items-center gap-2">
                            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#EAF3EF] text-[#1B6B50]">
                              <StepIcon className="h-4 w-4" aria-hidden="true" />
                            </span>
                            <span className="font-mono-tabular text-xs font-bold text-[#1B6B50]">
                              {step.step}
                            </span>
                          </div>
                          <span className="text-xs font-medium text-[#525D58]">
                            {step.timeHint}
                          </span>
                        </div>
                        <h4 className="text-base font-bold text-[#181D1B]">{step.title}</h4>
                        <p className="text-sm text-[#46504C] leading-relaxed">
                          {step.description}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* 4 Comfort Features with Icons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {t.roller.comfortFeatures.map((feature) => (
                  <div
                    key={feature.title}
                    className="rounded-xl border border-[#DCE2DD] bg-white p-5 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#EAF3EF]">
                        {renderComfortIcon(feature.iconName)}
                      </span>
                      <span className="font-mono-tabular text-xs font-bold text-[#1B6B50]">
                        {feature.metric}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-[#181D1B]">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-[#46504C] leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Large Kaspi Plaque 2 */}
              <KaspiPlaque
                title={t.roller.ctaPrompt}
                subtitle={t.cta.plaqueSub}
                price={t.cta.price}
                buttonLabel={t.cta.buyKaspi}
                locale={locale}
              />
            </div>
          </section>

          {/* 5. Product Characteristics / Specifications */}
          <section id="specs" className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-8">
            <div className="space-y-2.5 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#3B6E5C]">
                <ClipboardList className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.specs.sectionKicker}</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-[-0.02em] text-[#1C242B]">
                {t.specs.sectionTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#4B5864] leading-relaxed">
                {t.specs.sectionSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-8 rounded-2xl border border-[#DCE2E7] bg-[#FDFCFB] overflow-hidden">
                <dl className="divide-y divide-[#E7ECEF]">
                  {t.specs.items.map((spec) => (
                    <div
                      key={spec.label}
                      className="px-5 py-4 sm:px-6 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 items-baseline"
                    >
                      <dt className="sm:col-span-5 text-xs sm:text-sm font-medium text-[#55616D]">
                        {spec.label}
                      </dt>
                      <dd className="sm:col-span-7 text-sm sm:text-[15px] font-semibold text-[#1C242B]">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="lg:col-span-4 rounded-2xl border border-[#DCE2E7] bg-[#FDFCFB] overflow-hidden flex flex-col">
                <div className="flex-1 min-h-[240px] bg-[#F8F9FA]">
                  <ClinicalImage
                    src={PRODUCT_IMAGES.tubeStanding}
                    alt={t.specs.sectionTitle}
                    fallbackTitle={t.storeName}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 border-t border-[#E4E8EC] space-y-3 bg-white">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-mono-tabular text-xl font-extrabold text-[#181D1B]">
                      {t.cta.price}
                    </span>
                    <span className="text-xs font-medium text-[#1B6B50]">
                      {t.cta.stickyPriceNote}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-[#1C242B] leading-snug">
                    {t.specs.ctaPrompt}
                  </p>
                  <KaspiButton label={t.cta.buyKaspi} locale={locale} size="lg" fullWidth />
                </div>
              </div>
            </div>
          </section>

          {/* 6. Science & Nature: 4 Botanical Extracts */}
          <section
            id="science"
            className="border-t border-[#E4E8EC] bg-[#FDFCFB] py-14 sm:py-20"
          >
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-10">
              <div className="space-y-2.5 max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#3B6E5C]">
                  <Leaf className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.science.sectionKicker}</span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-bold tracking-[-0.02em] text-[#1C242B]">
                  {t.science.sectionTitle}
                </h2>
                <p className="text-sm sm:text-base text-[#4B5864] leading-relaxed">
                  {t.science.sectionSubtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-[#DCE2E7] bg-[#EBEAE4] min-h-[280px]">
                  <ClinicalImage
                    src={PRODUCT_IMAGES.botanicalLab}
                    alt={t.science.extractsTitle}
                    fallbackTitle={t.science.extractsTitle}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="lg:col-span-7 flex flex-col justify-between gap-5">
                  <h3 className="text-lg sm:text-xl font-bold text-[#1C242B]">
                    {t.science.extractsTitle}
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
                    {t.science.extracts.map((extract, idx) => {
                      const ExtractIcon = extractIcons[idx] ?? Leaf;
                      return (
                        <motion.article
                          key={extract.index}
                          initial={{ opacity: 0, y: 12 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{ duration: 0.35, delay: idx * 0.05 }}
                          className="rounded-xl border border-[#DCE2DD] bg-[#FAF9F6] p-5 flex flex-col justify-between gap-4"
                        >
                          <div className="space-y-2.5">
                            <div className="flex items-center justify-between gap-2">
                              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#EAF3EF] text-[#1B6B50]">
                                <ExtractIcon className="h-4 w-4" aria-hidden="true" />
                              </span>
                              <span className="text-xs font-medium text-[#1B6B50] truncate">
                                {extract.subtitle}
                              </span>
                            </div>
                            <h4 className="text-base font-bold text-[#181D1B] leading-snug">
                              {extract.name}
                            </h4>
                          </div>
                          <p className="text-sm text-[#46504C] leading-relaxed">
                            {extract.role}
                          </p>
                        </motion.article>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 7. Customer Reviews with Kazakh Names */}
          <section id="reviews" className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2.5 max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#3B6E5C]">
                  <BadgeCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.reviews.sectionKicker}</span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-bold tracking-[-0.02em] text-[#1C242B]">
                  {t.reviews.sectionTitle}
                </h2>
                <p className="text-sm sm:text-base text-[#4B5864] leading-relaxed">
                  {t.reviews.sectionSubtitle}
                </p>
              </div>

              {/* Store Trust Strip */}
              <div className="inline-flex items-center gap-3 rounded-xl border border-[#DCE2E7] bg-[#FDFCFB] px-4 py-2.5 self-start">
                <img
                  src={PRODUCT_IMAGES.storeLogo}
                  alt={t.storeName}
                  referrerPolicy="no-referrer"
                  className="h-10 w-10 rounded-lg object-cover shrink-0"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-[#1C242B]">{t.storeName}</span>
                    <span className="inline-flex items-center gap-1 rounded-md bg-[#FFF4E5] px-1.5 py-0.5 text-[11px] font-bold text-[#B55400]">
                      <span>5.0</span>
                      <Star className="h-3 w-3 fill-[#F14635] text-[#F14635]" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="text-xs text-[#4B5864]">{t.cta.storeBadge}</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {t.reviews.items.map((review, idx) => (
                <motion.article
                  key={review.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="rounded-2xl border border-[#DCE2E7] bg-[#FDFCFB] p-5 sm:p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className="flex items-center gap-1.5"
                        aria-label={t.reviews.ratingAria}
                      >
                        <span className="font-mono-tabular text-xs font-bold text-[#1C242B]">
                          5.0
                        </span>
                        <div className="flex items-center gap-0.5 text-[#F14635]">
                          {Array.from({ length: review.rating }).map((_, starIdx) => (
                            <Star
                              key={starIdx}
                              className="h-3.5 w-3.5 fill-current"
                              aria-hidden="true"
                            />
                          ))}
                        </div>
                      </div>
                      <span className="text-xs font-medium text-[#3B6E5C]">
                        {review.duration}
                      </span>
                    </div>

                    <p className="text-sm text-[#1C242B] leading-relaxed">
                      «{review.text}»
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E4E8EC] flex items-center justify-between gap-2">
                    <div>
                      <div className="text-sm font-bold text-[#1C242B]">{review.name}</div>
                      <div className="text-xs text-[#55616D]">
                        {review.city} · {review.problem}
                      </div>
                    </div>
                    <BadgeCheck
                      className="h-4 w-4 text-[#3B6E5C] shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                </motion.article>
              ))}
            </div>

            {/* Large Kaspi Plaque 3 */}
            <KaspiPlaque
              title={t.reviews.ctaPrompt}
              subtitle={t.cta.plaqueSub}
              price={t.cta.price}
              buttonLabel={t.cta.buyKaspi}
              locale={locale}
            />
          </section>

          {/* 8. Frequently Asked Questions (FAQ) */}
          <section
            id="faq"
            className="border-t border-[#E4E8EC] bg-[#FDFCFB] py-14 sm:py-20"
          >
            <div className="max-w-[1000px] mx-auto px-4 sm:px-6 space-y-8">
              <div className="space-y-2.5 max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#3B6E5C]">
                  <HelpCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.faq.sectionKicker}</span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-bold tracking-[-0.02em] text-[#1C242B]">
                  {t.faq.sectionTitle}
                </h2>
                <p className="text-sm sm:text-base text-[#4B5864] leading-relaxed">
                  {t.faq.sectionSubtitle}
                </p>
              </div>

              <div className="space-y-3">
                {t.faq.items.map((item) => {
                  const isOpen = openFaqId === item.id;
                  return (
                    <div
                      key={item.id}
                      className="rounded-xl border border-[#DCE2E7] bg-[#F8F9FA] overflow-hidden"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                        className="w-full px-5 py-4 sm:px-6 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#F2F5F7] transition-colors"
                      >
                        <span className="text-sm sm:text-base font-bold text-[#1C242B]">
                          {item.question}
                        </span>
                        <ChevronDown
                          className={`h-5 w-5 text-[#3B6E5C] shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden"
                          >
                            <div className="px-5 pb-5 sm:px-6 sm:pb-5 pt-1 text-sm text-[#45515C] leading-relaxed border-t border-[#E4E8EC] bg-white">
                              {item.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 9. Final Purchase Module */}
          <section id="buy" className="max-w-[1000px] mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-6">
            <div className="rounded-2xl border border-[#DCE2DD] bg-white p-6 sm:p-10 space-y-7 shadow-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-2 max-w-2xl">
                  <p className="text-xs sm:text-sm font-semibold text-[#F14635]">
                    {t.finalOffer.sectionKicker}
                  </p>
                  <h2 className="text-2xl sm:text-4xl font-bold tracking-[-0.02em] text-[#181D1B]">
                    {t.finalOffer.sectionTitle}
                  </h2>
                  <p className="text-sm sm:text-base text-[#46504C] leading-relaxed">
                    {t.finalOffer.sectionSubtitle}
                  </p>
                </div>

                <img
                  src={PRODUCT_IMAGES.tubeStanding}
                  alt={t.storeName}
                  referrerPolicy="no-referrer"
                  className="h-24 w-24 rounded-xl object-cover border border-[#DCE2DD] shrink-0 hidden sm:block"
                />
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 py-5 border-y border-[#E5E8E4]">
                {t.finalOffer.summaryItems.map((item) => (
                  <div key={item.value} className="space-y-1">
                    <div className="font-mono-tabular text-base sm:text-lg font-bold text-[#1B6B50]">
                      {item.value}
                    </div>
                    <div className="text-xs sm:text-sm text-[#46504C] leading-snug">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-[#DCE2DD] bg-[#FAF9F6] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-mono-tabular text-3xl sm:text-4xl font-extrabold tracking-tight text-[#181D1B] leading-none">
                    {t.cta.price}
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-[#46504C]">
                    {t.cta.priceNote}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-lg border border-[#CFE0D7] bg-[#EAF3EF] px-3 py-1.5 text-xs font-semibold text-[#1B6B50] shrink-0">
                  <BadgeCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.cta.storeBadge}</span>
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <KaspiButton label={t.cta.buyKaspi} locale={locale} size="xl" pulse />
                  <p className="text-xs sm:text-sm text-[#46504C] leading-relaxed">
                    {t.finalOffer.kaspiNote}
                  </p>
                </div>

                <p className="flex items-start gap-2 rounded-lg border border-[#E5E8E4] bg-[#FAF9F6] px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed text-[#46504C]">
                  <BadgeCheck className="mt-0.5 h-4 w-4 text-[#1B6B50] shrink-0" aria-hidden="true" />
                  <span>{t.cta.sellerHint}</span>
                </p>
              </div>
            </div>

            {/* Social / Instagram Card */}
            <div className="rounded-2xl border border-[#DCE2DD] bg-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF3EF] text-[#1B6B50] shrink-0">
                  <Instagram className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-[#181D1B]">{t.social.title}</h3>
                  <p className="text-xs sm:text-sm text-[#46504C]">{t.social.subtitle}</p>
                </div>
              </div>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#DCE2DD] bg-[#FAF9F6] px-5 py-3 text-sm font-semibold text-[#181D1B] hover:border-[#1B6B50] hover:text-[#1B6B50] transition-colors whitespace-nowrap shrink-0"
              >
                <Instagram className="h-4 w-4 text-[#1B6B50]" aria-hidden="true" />
                <span>
                  {t.social.instagramLabel} ({t.social.instagramHandle})
                </span>
                <ArrowUpRight className="h-4 w-4 opacity-70" aria-hidden="true" />
              </a>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="border-t border-[#E4E8EC] bg-[#FDFCFB] pt-10 pb-24">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <div className="flex items-center gap-2.5">
                <img
                  src={PRODUCT_IMAGES.storeLogo}
                  alt={t.storeName}
                  referrerPolicy="no-referrer"
                  className="h-8 w-8 rounded-lg object-cover shrink-0"
                />
                <span className="text-base font-extrabold tracking-[-0.03em] text-[#1C242B]">
                  {t.storeName}
                </span>
              </div>
              <p className="font-mono-tabular text-xs font-medium text-[#3B6E5C]">
                {t.footer.certLine}
              </p>
              <p className="text-xs text-[#55616D] leading-relaxed">
                {t.footer.legalNote}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col items-start md:items-end gap-3 shrink-0">
              <a
                href={footerKaspiHref}
                target="_blank"
                rel="noopener"
                onClick={(e) => handleMobzioClick(e, locale)}
                className="text-sm font-semibold text-[#F14635] hover:text-[#D93829] hover:underline whitespace-nowrap"
              >
                {t.footer.kaspiLinkLabel} →
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B6B50] hover:underline whitespace-nowrap"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                <span>Instagram {t.social.instagramHandle}</span>
              </a>
            </div>
          </div>
        </footer>

        {/* Sticky Bottom Kaspi Bar */}
        <StickyKaspiBar
          price={t.cta.price}
          priceNote={t.cta.priceNote}
          stickyPriceNote={t.cta.stickyPriceNote}
          buttonLabel={t.cta.stickyBuyKaspi}
          locale={locale}
        />
      </div>
    </MotionConfig>
  );
}
