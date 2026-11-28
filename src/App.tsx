import { useEffect, useState } from 'react';
import { MapPin, Phone, ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { RotatingText, HoloCard } from './components/ReactBitsTyped';
import { RadialCarousel } from './components/RadialCarousel';
import { MenuSection } from './components/MenuSection';
import { ReservationsSection } from './components/ReservationsSection';
import {
  AnimatedCounter,
  IngredientMarquee,
  LineMaskReveal,
  MagneticButton,
} from './components/MotionPrimitives';
import {
  ABOUT_COUNTERS,
  ABOUT_MEDIA,
  GALLERY_MOMENTS,
  HERO_MEDIA,
  MARQUEE_INGREDIENTS,
  RESTAURANT,
  SIGNATURE_CARDS,
} from './data/restaurant';

export default function App() {
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(0);

  const isUnknownRoute =
    typeof window !== 'undefined' &&
    window.location.pathname !== '/' &&
    window.location.pathname !== '/index.html';

  useEffect(() => {
    if (!galleryOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setGalleryOpen(false);
      } else if (e.key === 'ArrowRight') {
        setGalleryIndex((prev) => (prev + 1) % GALLERY_MOMENTS.length);
      } else if (e.key === 'ArrowLeft') {
        setGalleryIndex((prev) => (prev - 1 + GALLERY_MOMENTS.length) % GALLERY_MOMENTS.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [galleryOpen]);

  if (isUnknownRoute) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#0F0B08] px-5 text-center text-[#F5EBDD]">
        <p className="text-[14px] font-medium tracking-[0.14em] text-[#C8913B] uppercase">
          404 · Page Not Found
        </p>
        <h1 className="section-heading mt-4 text-[#F5EBDD]">
          This table could not be found
        </h1>
        <p className="mt-4 max-w-[60ch] text-[17px] leading-[1.65] text-[#C9B8A3] md:text-[18px]">
          The page you requested is no longer on our menu. Return to our West Loop dining room to explore tonight&apos;s dishes or request a seat.
        </p>
        <a
          href="/"
          className="mt-8 inline-flex h-[48px] md:h-[52px] items-center justify-center rounded-[16px] bg-[#C8913B] px-7 text-[16px] font-medium text-[#0F0B08] hover:bg-[#d7a14a]"
        >
          Return to {RESTAURANT.name}
        </a>
      </div>
    );
  }

  const activeMoment = GALLERY_MOMENTS[galleryIndex] ?? GALLERY_MOMENTS[0];

  return (
    <div id="top" className="min-h-screen bg-[#0F0B08] text-[#F5EBDD]">
      <Navbar />

      <main id="main-content" tabIndex={-1}>
        {/* 2. Hero */}
        <section
          data-hero-section
          aria-label="Welcome to Osteria Brava"
          className="relative flex min-h-[580px] flex-col justify-center overflow-hidden pt-[84px] pb-12 md:min-h-[min(90svh,920px)] md:pt-[120px] md:pb-24"
        >
          <img
            src={HERO_MEDIA.src}
            alt={HERO_MEDIA.alt}
            width={2400}
            height={1350}
            className="absolute inset-0 h-full w-full object-cover object-center"
            fetchPriority="high"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[rgba(15,11,8,0.62)]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0F0B08] via-transparent to-[#0F0B08]/35"
          />

          <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-col gap-4 px-5 md:gap-6 md:px-6">
            <p className="text-[14px] font-medium tracking-[0.14em] text-[#C8913B] uppercase">
              {RESTAURANT.neighborhood} · {RESTAURANT.city}
            </p>
            <h1 className="hero-display text-[#F5EBDD]">
              <span className="block">Wood-fired,</span>
              <span className="mt-1.5 flex flex-wrap items-baseline gap-x-4 gap-y-[0.1em] md:mt-3">
                <span>always</span>
                <span className="basis-full md:basis-auto rotating-word-wrap">
                  <RotatingText
                    texts={['unhurried.', 'candlelit.', 'seasonal.', 'by hand.']}
                    effect="slide"
                    staggerFrom="last"
                    staggerDuration={0.025}
                    rotationInterval={2800}
                    splitLevelClassName="overflow-hidden pb-1"
                    highlight
                    highlightColor="#C8913B"
                    pauseOnHover
                  />
                </span>
              </span>
            </h1>

            <p className="max-w-[60ch] text-[17px] leading-[1.65] text-[#F5EBDD]/90 md:text-[18px] md:leading-[1.6]">
              {RESTAURANT.tagline} Handmade Emilia-Romagna pasta, white-oak hearth cuts, and an underground Barolo vault at 842 W Randolph.
            </p>

            <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <MagneticButton
                href="#reservations"
                className="bg-[#C8913B] text-[#0F0B08] hover:bg-[#d7a14a]"
              >
                Reserve a table
              </MagneticButton>
              <a
                href="#menu"
                className="inline-flex h-[48px] md:h-[52px] w-full items-center justify-center rounded-[16px] border border-[rgba(245,235,221,0.28)] bg-[#0F0B08]/60 px-7 text-[16px] font-medium text-[#F5EBDD] backdrop-blur-sm transition-colors hover:border-[#C8913B] hover:text-[#C8913B] sm:w-auto"
              >
                View the menu
              </a>
            </div>
          </div>
        </section>

        {/* 3. About */}
        <section
          id="about"
          aria-labelledby="about-heading"
          className="scroll-mt-20 border-t border-[rgba(245,235,221,0.14)] bg-[#1A130E] py-[72px] md:py-[104px]"
        >
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-5 md:px-6 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <p className="text-[14px] font-medium tracking-[0.14em] text-[#C8913B] uppercase">
                Our Kitchen
              </p>
              <h2
                id="about-heading"
                className="section-heading mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-[0.1em] text-[#F5EBDD]"
              >
                <span>Built on fire and</span>
                <span className="basis-full md:basis-auto rotating-word-wrap">
                  <RotatingText
                    texts={['patience', 'grain', 'heritage', 'tradition']}
                    effect="flip"
                    staggerFrom="first"
                    staggerDuration={0.025}
                    rotationInterval={2900}
                    pauseOnHover
                    mainClassName="text-[#C8913B]"
                  />
                </span>
              </h2>

              <LineMaskReveal
                className="mt-7 max-w-[60ch] space-y-5 text-[17px] leading-[1.65] text-[#C9B8A3] md:text-[18px] md:leading-[1.6]"
                lines={[
                  'Every morning at eight, our pasta makers turn stone-milled semolina and deep-amber farm yolks across seasoned beechwood tables.',
                  'By five, white oak coals heat the brick hearth to 850 degrees—searing dry-aged porterhouse, blistering rosemary focaccia, and simmering bone-marrow ragù.',
                  'Nothing leaves the pass rushed. Each plate arrives when the ember, broth, and cellar glass align.',
                ]}
              />

              <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
                {ABOUT_COUNTERS.map((counter) => (
                  <AnimatedCounter
                    key={counter.id}
                    target={counter.target}
                    suffix={counter.suffix}
                    label={counter.label}
                  />
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-[16px] border border-[rgba(245,235,221,0.14)] bg-[#0F0B08]">
                <img
                  src={ABOUT_MEDIA.src}
                  alt={ABOUT_MEDIA.alt}
                  width={1200}
                  height={1600}
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 4. Menu (CircularCarousel + accessible text list) */}
        <MenuSection />

        {/* 5. Signature Cards (HoloCards) */}
        <section
          aria-labelledby="signatures-heading"
          className="border-t border-[rgba(245,235,221,0.14)] bg-[#1A130E] py-[72px] md:py-[104px]"
        >
          <div className="mx-auto max-w-[1200px] px-5 md:px-6">
            <div className="max-w-2xl">
              <p className="text-[14px] font-medium tracking-[0.14em] text-[#C8913B] uppercase">
                Chef&apos;s Signature Editions
              </p>
              <h2
                id="signatures-heading"
                className="section-heading mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-[0.1em] text-[#F5EBDD]"
              >
                <span>Three icons of the</span>
                <span className="basis-full md:basis-auto rotating-word-wrap">
                  <RotatingText
                    texts={['hearth', 'cellar', 'season', 'table']}
                    effect="drop"
                    staggerFrom="first"
                    staggerDuration={0.025}
                    rotationInterval={2500}
                    pauseOnHover
                    mainClassName="text-[#C8913B]"
                  />
                </span>
              </h2>
              <p className="mt-4 max-w-[60ch] text-[17px] leading-[1.65] text-[#C9B8A3] md:text-[18px] md:leading-[1.6]">
                Tilt each collectible plate card to catch the etched foil details of our three most requested evening dishes.
              </p>
            </div>

            <div className="mt-14 grid grid-cols-1 justify-items-center gap-12 md:grid-cols-3 md:gap-8">
              {SIGNATURE_CARDS.map((card) => (
                <article
                  key={card.id}
                  className="flex w-full max-w-[320px] flex-col items-center text-center"
                >
                  <HoloCard
                    image={card.image}
                    alt={card.alt}
                    preset="gold"
                    foilColor="#d8a852"
                    width={300}
                    tiltMax={8}
                    idle
                    edgeSparkle={0.3}
                    intensity={0.5}
                    radius={16}
                  />
                  <div className="mt-6">
                    <p className="text-[14px] text-[#C8913B]">
                      {card.course} · <span className="tabular-nums">{card.price}</span>
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl text-[#F5EBDD]">
                      {card.title}
                    </h3>
                    <p className="mt-2 max-w-[60ch] text-[15px] leading-[1.55] text-[#C9B8A3]">
                      {card.caption}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Gallery (RadialCarousel) */}
        <section
          id="gallery"
          aria-labelledby="gallery-heading"
          className="scroll-mt-20 overflow-hidden border-t border-[rgba(245,235,221,0.14)] bg-[#0F0B08] py-16 md:py-24"
        >
          <div className="mx-auto max-w-[1200px] px-5 text-center md:px-6">
            <p className="text-[14px] font-medium tracking-[0.14em] text-[#C8913B] uppercase">
              Moments Inside
            </p>
            <h2
              id="gallery-heading"
              className="section-heading mt-3 flex flex-wrap items-baseline justify-center gap-x-4 gap-y-[0.1em] text-[#F5EBDD]"
            >
              <span>Evenings spent in</span>
              <span className="basis-full md:basis-auto rotating-word-wrap justify-center">
                <RotatingText
                  texts={['amber', 'warmth', 'evening', 'candlelight']}
                  effect="blur"
                  staggerFrom="last"
                  staggerDuration={0.02}
                  rotationInterval={3100}
                  pauseOnHover
                  mainClassName="text-[#C8913B]"
                />
              </span>
            </h2>
            <p className="mx-auto mt-3 max-w-[60ch] text-[16px] text-[#C9B8A3]">
              Tap to open, drag to spin
            </p>

            <div className="mt-8 flex min-h-[520px] items-center justify-center md:mt-12 md:min-h-[620px]">
              <RadialCarousel
                items={GALLERY_MOMENTS}
                radius={260}
                thumbnailSize={110}
                centerSize={400}
              />
            </div>

            <div className="mt-4 flex justify-center">
              <button
                type="button"
                onClick={() => setGalleryOpen(true)}
                className="inline-flex h-[48px] md:h-[52px] items-center justify-center rounded-[16px] border border-[rgba(245,235,221,0.2)] px-6 text-[16px] font-medium text-[#F5EBDD] transition-colors hover:border-[#C8913B] hover:text-[#C8913B] cursor-pointer"
              >
                Open gallery
              </button>
            </div>
          </div>
        </section>

        {/* 7. Marquee Band */}
        <section
          aria-label="Signature ingredients"
          className="border-t border-b border-[rgba(245,235,221,0.14)] bg-[#1A130E] py-12"
        >
          <IngredientMarquee items={MARQUEE_INGREDIENTS} />
        </section>

        {/* 8. Reservations and Gift Card */}
        <ReservationsSection />

        {/* 9. Visit */}
        <section
          id="visit"
          aria-labelledby="visit-heading"
          className="scroll-mt-20 border-t border-[rgba(245,235,221,0.14)] bg-[#0F0B08] py-[72px] md:py-[104px]"
        >
          <div className="mx-auto max-w-[1200px] px-5 md:px-6">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="text-[14px] font-medium tracking-[0.14em] text-[#C8913B] uppercase">
                  Visit Us
                </p>
                <h2
                  id="visit-heading"
                  className="section-heading mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-[0.1em] text-[#F5EBDD]"
                >
                  <span>Find us on</span>
                  <span className="basis-full md:basis-auto rotating-word-wrap">
                    <RotatingText
                      texts={['Randolph', 'West Loop', 'Fulton']}
                      effect="slide"
                      staggerFrom="first"
                      staggerDuration={0.025}
                      rotationInterval={2700}
                      pauseOnHover
                      mainClassName="text-[#C8913B]"
                    />
                  </span>
                </h2>

                <div className="mt-8 space-y-6 text-[17px] text-[#C9B8A3]">
                  <div className="flex items-start gap-3.5">
                    <MapPin size={20} className="mt-1 shrink-0 text-[#C8913B]" aria-hidden="true" />
                    <div>
                      <p className="font-medium text-[#F5EBDD]">{RESTAURANT.address}</p>
                      <p className="mt-1.5 max-w-[60ch] text-[15px] leading-[1.6] text-[#C9B8A3]">
                        {RESTAURANT.transportNote}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3.5">
                    <Phone size={20} className="shrink-0 text-[#C8913B]" aria-hidden="true" />
                    <a
                      href={RESTAURANT.phoneHref}
                      className="font-medium text-[#F5EBDD] tabular-nums hover:text-[#C8913B]"
                    >
                      {RESTAURANT.phone}
                    </a>
                  </div>
                </div>

                <div className="mt-8">
                  <a
                    href={RESTAURANT.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-[48px] md:h-[52px] items-center gap-2 rounded-[16px] border border-[rgba(245,235,221,0.2)] px-6 text-[16px] font-medium text-[#F5EBDD] transition-colors hover:border-[#C8913B] hover:text-[#C8913B]"
                  >
                    <span>Get Directions</span>
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-[16px] border border-[rgba(245,235,221,0.14)] bg-[#1A130E] p-6 sm:p-8">
                  <h3 className="font-display text-2xl text-[#F5EBDD]">
                    Service Hours
                  </h3>
                  <table className="mt-5 w-full border-collapse text-left">
                    <caption className="sr-only">Weekly dining room service hours</caption>
                    <tbody>
                      {RESTAURANT.hours.map((row) => (
                        <tr
                          key={row.days}
                          className="border-b border-[rgba(245,235,221,0.12)] last:border-b-0"
                        >
                          <th
                            scope="row"
                            className="py-4 pr-4 text-[16px] font-medium text-[#F5EBDD]"
                          >
                            {row.days}
                          </th>
                          <td className="py-4 text-right text-[16px] text-[#C9B8A3] tabular-nums">
                            {row.time}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 10. Footer */}
      <footer className="border-t border-[rgba(245,235,221,0.14)] bg-[#0F0B08] pt-16 pb-24 md:pb-14">
        <div className="mx-auto max-w-[1200px] px-5 md:px-6">
          <div className="border-b border-[rgba(245,235,221,0.14)] pb-10">
            <p className="font-display text-[clamp(40px,9vw,124px)] leading-[1.0] tracking-tight text-[#F5EBDD]">
              {RESTAURANT.name}
            </p>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-8 gap-y-3">
              <a href="#menu" className="text-[15px] text-[#C9B8A3] hover:text-[#F5EBDD]">
                Menu
              </a>
              <a href="#gallery" className="text-[15px] text-[#C9B8A3] hover:text-[#F5EBDD]">
                Gallery
              </a>
              <a href="#about" className="text-[15px] text-[#C9B8A3] hover:text-[#F5EBDD]">
                About
              </a>
              <a href="#reservations" className="text-[15px] text-[#C9B8A3] hover:text-[#F5EBDD]">
                Reservations
              </a>
              <a href="#visit" className="text-[15px] text-[#C9B8A3] hover:text-[#F5EBDD]">
                Visit
              </a>
            </nav>

            <p className="text-[14px] text-[#C9B8A3]">
              © {new Date().getFullYear()} {RESTAURANT.name} · 842 W Randolph St, Chicago
            </p>
          </div>
        </div>
      </footer>

      {galleryOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Dining room photo gallery"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F0B08]/95 p-5 backdrop-blur-md"
        >
          <div className="w-full max-w-[780px] rounded-[16px] border border-[rgba(245,235,221,0.14)] bg-[#1A130E] p-5 sm:p-8">
            <div className="flex items-center justify-between gap-4 border-b border-[rgba(245,235,221,0.14)] pb-4">
              <p className="text-[15px] font-medium text-[#C8913B] tabular-nums">
                Moment {galleryIndex + 1} of {GALLERY_MOMENTS.length}
              </p>
              <button
                type="button"
                onClick={() => setGalleryOpen(false)}
                aria-label="Close gallery"
                className="inline-flex h-11 items-center gap-2 rounded-[16px] border border-[rgba(245,235,221,0.2)] px-4 text-[15px] font-medium text-[#F5EBDD] hover:border-[#C8913B] cursor-pointer"
              >
                <X size={18} aria-hidden="true" />
                <span>Close</span>
              </button>
            </div>

            <div className="mt-5 overflow-hidden rounded-[16px] border border-[rgba(245,235,221,0.14)] bg-[#0F0B08]">
              <img
                src={activeMoment.url}
                alt={activeMoment.title}
                width={1200}
                height={1200}
                className="aspect-square max-h-[55vh] w-full object-cover"
              />
            </div>

            <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-[60ch] text-[16px] text-[#F5EBDD]">{activeMoment.title}</p>
              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setGalleryIndex(
                      (prev) => (prev - 1 + GALLERY_MOMENTS.length) % GALLERY_MOMENTS.length
                    )
                  }
                  aria-label="Previous gallery photo"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[16px] border border-[rgba(245,235,221,0.2)] text-[#F5EBDD] hover:border-[#C8913B] cursor-pointer"
                >
                  <ChevronLeft size={20} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setGalleryIndex((prev) => (prev + 1) % GALLERY_MOMENTS.length)
                  }
                  aria-label="Next gallery photo"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[16px] border border-[rgba(245,235,221,0.2)] text-[#F5EBDD] hover:border-[#C8913B] cursor-pointer"
                >
                  <ChevronRight size={20} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
