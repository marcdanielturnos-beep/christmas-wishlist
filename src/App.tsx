import { useEffect, useState } from 'react';
import { ArrowUp, Check, Share2 } from 'lucide-react';
import {
  KRIS_KRINGLE_NOTES,
  WISHLIST_ITEMS,
  type WishlistItem,
} from './data/wishlistData';
import { DanielEagleDance } from './components/DanielEagleDance';
import { DrDoomIllustration } from './components/DrDoomIllustration';
import { HolidayMusicPlayer } from './components/HolidayMusicPlayer';
import { ItemDetailModal } from './components/ItemDetailModal';
import { SnowfallCanvas } from './components/SnowfallCanvas';
import { WishlistCard } from './components/WishlistCard';

const CUSTOM_PHOTOS_STORAGE_KEY = 'daniels_wishlist_2026_custom_photos';

function loadSavedPhotos(): Record<number, string> {
  try {
    const raw = window.localStorage.getItem(CUSTOM_PHOTOS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, string>;
    const normalized: Record<number, string> = {};
    for (const [key, value] of Object.entries(parsed)) {
      const id = Number(key);
      if (!Number.isNaN(id) && typeof value === 'string') {
        normalized[id] = value;
      }
    }
    return normalized;
  } catch {
    return {};
  }
}

export default function App() {
  const [activeStoreItem, setActiveStoreItem] = useState<WishlistItem | null>(
    null,
  );
  const [customImages] = useState<Record<number, string>>(() =>
    loadSavedPhotos(),
  );
  const [copiedLink, setCopiedLink] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 380);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleShareWishlist = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      const input = document.createElement('input');
      input.value = url;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="top" className="relative min-h-screen text-[#4E3925]">
      {/* Subtle Performance-Friendly Falling Snow */}
      <SnowfallCanvas />

      {/* 3-Zone Top Bar */}
      <header className="relative z-20 border-b border-[#4E3925]/10 bg-[#F5EBDD]/85 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="font-serif text-lg sm:text-xl font-bold tracking-[0.16em] uppercase text-[#783F43] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#783F43] rounded-xs"
          >
            Daniel&apos;s Wishlist 2026
          </a>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#765F49]"
          >
            <a
              href="#wishlist"
              className="hover:text-[#783F43] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Wishlist
            </a>
            <a
              href="#kris-kringle"
              className="hover:text-[#783F43] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Sizing &amp; Notes
            </a>
            <a
              href="#greeting"
              className="hover:text-[#783F43] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Greeting
            </a>
          </nav>

          {/* Zone 3: Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleShareWishlist}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#783F43] text-[#FFFDF9] text-xs sm:text-sm font-semibold hover:bg-[#5E2F33] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#783F43] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5EBDD]"
            >
              {copiedLink ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Link Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Share Wishlist</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-20">
        {/* SECTION 1: HERO / LANDING STATIONERY CARD */}
        <section
          aria-labelledby="hero-heading"
          className="pt-10 pb-10 sm:pt-14 sm:pb-14 px-5 sm:px-8"
        >
          <div className="max-w-4xl mx-auto">
            <div className="relative rounded-3xl bg-gradient-to-b from-[#FFFDF9] to-[#FAF4EB] border border-[#D8B77A]/70 shadow-[0_12px_34px_rgba(78,57,37,0.07)] px-6 py-11 sm:px-14 sm:py-14 text-center">
              {/* Subtle Scrapbook Paper Tape Corners */}
              <span
                aria-hidden="true"
                className="hidden sm:block absolute -top-2.5 left-9 w-16 h-5 bg-[#D8B77A]/40 border border-[#4E3925]/10 -rotate-6"
              />
              <span
                aria-hidden="true"
                className="hidden sm:block absolute -top-2.5 right-9 w-16 h-5 bg-[#D8B77A]/40 border border-[#4E3925]/10 rotate-6"
              />

              {/* Inner Stationery Dashed Frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded-[18px] border border-dashed border-[#78866B]/35"
              />

              <div className="relative z-10 flex flex-col items-center">
                {/* Animated Dr. Doom Waving Hello */}
                <div className="mb-3">
                  <DrDoomIllustration />
                </div>

                {/* Personalized Greeting (No "Santa") */}
                <p className="font-serif italic text-xl sm:text-2xl text-[#783F43] mb-2">
                  Hello! Welcome to my little wishlist.
                </p>

                {/* Main Heading */}
                <h1
                  id="hero-heading"
                  className="font-serif text-[clamp(2.4rem,5vw,3.75rem)] font-semibold leading-[1.06] tracking-tight text-[#4E3925] mb-3 text-balance"
                >
                  My Christmas Wishlist
                </h1>

                {/* Subheading */}
                <p className="font-serif italic text-lg sm:text-[1.35rem] text-[#78866B] max-w-xl text-balance">
                  A little guide to the things I&apos;d love to unwrap this
                  Christmas.
                </p>

                {/* Decorative Christmas Divider */}
                <div
                  aria-hidden="true"
                  className="flex items-center justify-center gap-3.5 w-full max-w-[260px] my-6"
                >
                  <span className="flex-1 h-px bg-gradient-to-r from-transparent via-[#D8B77A] to-transparent" />
                  <svg
                    width="34"
                    height="18"
                    viewBox="0 0 34 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M17 1.5L19 7L24.5 9L19 11L17 16.5L15 11L9.5 9L15 7L17 1.5Z"
                      fill="#D8B77A"
                      stroke="#783F43"
                      strokeWidth="1"
                    />
                    <circle cx="3.5" cy="9" r="1.8" fill="#78866B" />
                    <circle cx="30.5" cy="9" r="1.8" fill="#78866B" />
                  </svg>
                  <span className="flex-1 h-px bg-gradient-to-r from-transparent via-[#D8B77A] to-transparent" />
                </div>

                {/* Short Warm Note */}
                <p className="text-sm sm:text-[15.5px] text-[#765F49] max-w-lg leading-relaxed">
                  Thank you for checking out my wishlist. No pressure, just a
                  little inspiration for this year&apos;s gift exchange!
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: WISHLIST GRID */}
        <section
          id="wishlist"
          aria-label="Wishlist items"
          className="py-6 sm:py-10 px-5 sm:px-8"
        >
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
              {WISHLIST_ITEMS.map((item) => (
                <WishlistCard
                  key={item.id}
                  item={item}
                  customImage={customImages[item.id]}
                  onOpenStoreModal={setActiveStoreItem}
                />
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: A LITTLE NOTE FOR MY KRIS KRINGLE */}
        <section
          id="kris-kringle"
          aria-labelledby="kris-kringle-heading"
          className="py-10 sm:py-16 px-5 sm:px-8"
        >
          <div className="max-w-4xl mx-auto">
            <article className="relative rounded-3xl bg-[#FFFDF9] border border-[#D8B77A]/70 shadow-[0_10px_30px_rgba(78,57,37,0.06)] px-6 pt-12 pb-10 sm:px-12 sm:pt-14 sm:pb-12">
              {/* Wax Seal Emblem */}
              <div
                aria-hidden="true"
                className="absolute -top-5 left-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-[#783F43] text-[#D8B77A] border-[3px] border-[#F5EBDD] shadow-[0_6px_14px_rgba(120,63,67,0.28)] flex items-center justify-center text-base"
              >
                ✦
              </div>

              <div className="text-center max-w-2xl mx-auto mb-9">
                <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#78866B] mb-2">
                  Sizing &amp; Gift Reminders
                </p>
                <h2
                  id="kris-kringle-heading"
                  className="font-serif text-3xl sm:text-[2.45rem] font-semibold text-[#4E3925] mb-3 text-balance"
                >
                  A Little Note for My Kris Kringle
                </h2>
                <p className="text-sm sm:text-[15px] text-[#765F49] leading-relaxed">
                  {KRIS_KRINGLE_NOTES.intro}
                </p>
              </div>

              {/* Clean Hairline-Separated Preferences Grid (No Cards-Inside-Cards) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-6 border-t border-b border-[#4E3925]/12 py-7 mb-7">
                {KRIS_KRINGLE_NOTES.preferences.map((pref) => (
                  <div key={pref.label}>
                    <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#783F43] mb-1.5">
                      {pref.label}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-[#4E3925] leading-relaxed">
                      {pref.value}
                    </p>
                  </div>
                ))}
              </div>

              <p className="text-center font-serif italic text-xl sm:text-2xl text-[#783F43]">
                {KRIS_KRINGLE_NOTES.signoff}
              </p>
            </article>
          </div>
        </section>

        {/* SECTION 4: CLOSING CHRISTMAS GREETING */}
        <section
          id="greeting"
          aria-label="Christmas greeting"
          className="pt-4 pb-16 sm:pb-20 px-5 sm:px-8"
        >
          <div className="max-w-2xl mx-auto text-center">
            <div
              aria-hidden="true"
              className="flex items-center justify-center gap-4 max-w-[210px] mx-auto mb-5"
            >
              <span className="flex-1 h-px bg-gradient-to-r from-transparent via-[#D8B77A] to-transparent" />
              <span className="font-serif text-lg text-[#783F43]">✦</span>
              <span className="flex-1 h-px bg-gradient-to-r from-transparent via-[#D8B77A] to-transparent" />
            </div>

            <blockquote className="font-serif italic text-xl sm:text-[1.65rem] leading-relaxed text-[#4E3925] text-balance">
              &ldquo;Maraming salamat, ka-exchange gift! Huwag kang ma-pressure,
              inspirasyon lang naman &rsquo;to—pero kung masusunod mo, promise
              hindi ako choosy sa gift wrap… kahit dyaryo pa &rsquo;yan, basta
              may laman! Maligayang Pasko!&rdquo;
            </blockquote>

            <p className="mt-7 pt-5 border-t border-[#4E3925]/12 text-xs sm:text-sm text-[#765F49] leading-relaxed max-w-xl mx-auto">
              <span className="font-semibold text-[#783F43]">Disclaimer:</span>{' '}
              This wishlist is officially universal for every Christmas party
              I&rsquo;m attending this year—so don&rsquo;t panic at the lineup.
              I&rsquo;ll cross items off as soon as they&rsquo;re granted, so
              consider this friendly first-come, first-served gift hunting!
            </p>
          </div>
        </section>
      </main>

      {/* QUIET EDITORIAL FOOTER */}
      <footer className="relative z-20 border-t border-[#4E3925]/12 bg-[#FAF4EB]/80 py-10 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto flex flex-col items-center text-center gap-2">
          <DanielEagleDance />
          <p className="font-serif text-sm font-bold tracking-[0.2em] uppercase text-[#783F43]">
            Daniel&apos;s Wishlist 2026
          </p>
        </div>
      </footer>

      {/* FLOATING HOLIDAY MUSIC PLAYER */}
      <HolidayMusicPlayer />

      {/* FLOATING BACK-TO-TOP BUTTON */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        title="Back to top"
        className={`fixed right-5 bottom-6 z-40 w-11 h-11 rounded-full bg-[#783F43] text-[#FFFDF9] border border-[#D8B77A]/80 shadow-[0_8px_22px_rgba(78,57,37,0.22)] flex items-center justify-center transition-[opacity,transform] duration-200 cursor-pointer hover:bg-[#5E2F33] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#783F43] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5EBDD] ${
          showBackToTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-5 h-5" aria-hidden="true" />
      </button>

      {/* IN-STORE FIND DETAILS MODAL */}
      <ItemDetailModal
        item={activeStoreItem}
        customImage={
          activeStoreItem ? customImages[activeStoreItem.id] : undefined
        }
        onClose={() => setActiveStoreItem(null)}
      />
    </div>
  );
}
