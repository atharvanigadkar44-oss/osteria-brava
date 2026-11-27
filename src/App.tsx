import { MapPin, Phone, ArrowUpRight } from 'lucide-react';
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
  return (
    <div id="top" className="min-h-screen bg-[#0F0B08] text-[#F5EBDD]">
      <Navbar />

      <main>
        {/* 2. Hero */}
        <section
          aria-label="Welcome to Osteria Brava"
          className="relative flex items-end overflow-hidden"
          style={{ height: 'clamp(640px, 90svh, 940px)' }}
        >
          <img
            src={HERO_MEDIA.src}
            alt={HERO_MEDIA.alt}
            className="absolute inset-0 h-full w-full object-cover object-center"
            fetchPriority="high"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0F0B08] via-[#0F0B08]/65 to-[#0F0B08]/40"
          />

          <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6 pt-24 pb-24 md:pt-28 md:pb-24">
            <p className="mb-4 text-[14px] font-medium tracking-[0.14em] text-[#C8913B] uppercase">
              {RESTAURANT.neighborhood} · {RESTAURANT.city}
            </p>
            <h1 className="hero-display text-[#F5EBDD]">
              <span className="block">Wood-fired craft,</span>
              <span className="mt-3 flex flex-wrap items-baseline gap-x-4 md:mt-4">
                <span>always</span>
                <RotatingText
                  texts={['unhurried.', 'candlelit.', 'seasonal.', 'by hand.']}
                  effect="slide"
                  staggerFrom="last"
                  staggerDuration={0.025}
                  rotationInterval={2600}
                  splitLevelClassName="overflow-hidden pb-1"
                  highlight
                  highlightColor="#C8913B"
                  pauseOnHover
                />
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-[18px] leading-[1.6] text-[#F5EBDD]/90">
              {RESTAURANT.tagline} Handmade Emilia-Romagna pasta, white-oak hearth cuts, and an underground Barolo vault at 842 W Randolph.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <MagneticButton
                href="#reservations"
                className="bg-[#C8913B] text-[#0F0B08] hover:bg-[#d7a14a]"
              >
                Reserve a table
              </MagneticButton>
              <a
                href="#menu"
                className="inline-flex min-h-[52px] w-full items-center justify-center rounded-[16px] border border-[rgba(245,235,221,0.28)] bg-[#0F0B08]/60 px-7 py-3.5 text-[16px] font-medium text-[#F5EBDD] backdrop-blur-sm transition-colors hover:border-[#C8913B] hover:text-[#C8913B] sm:w-auto"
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
          className="scroll-mt-20 border-t border-[rgba(245,235,221,0.14)] bg-[#1A130E] py-20 md:py-[104px]"
        >
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <p className="text-[14px] font-medium tracking-[0.14em] text-[#C8913B] uppercase">
                Our Kitchen
              </p>
              <h2
                id="about-heading"
                className="section-heading mt-3 flex flex-wrap items-baseline gap-x-4 text-[#F5EBDD]"
              >
                <span>Built on fire and</span>
                <RotatingText
                  texts={['patience', 'grain', 'heritage', 'tradition']}
                  effect="flip"
                  staggerFrom="first"
                  staggerDuration={0.025}
                  rotationInterval={2900}
                  pauseOnHover
                  mainClassName="text-[#C8913B]"
                />
              </h2>

              <LineMaskReveal
                className="mt-7 space-y-5 text-[18px] leading-[1.6] text-[#C9B8A3]"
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
          className="border-t border-[rgba(245,235,221,0.14)] bg-[#1A130E] py-20 md:py-[104px]"
        >
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="max-w-2xl">
              <p className="text-[14px] font-medium tracking-[0.14em] text-[#C8913B] uppercase">
                Chef&apos;s Signature Editions
              </p>
              <h2
                id="signatures-heading"
                className="section-heading mt-3 flex flex-wrap items-baseline gap-x-4 text-[#F5EBDD]"
              >
                <span>Three icons of the</span>
                <RotatingText
                  texts={['hearth', 'cellar', 'season', 'table']}
                  effect="drop"
                  staggerFrom="first"
                  staggerDuration={0.025}
                  rotationInterval={2500}
                  pauseOnHover
                  mainClassName="text-[#C8913B]"
                />
              </h2>
              <p className="mt-4 text-[18px] leading-[1.6] text-[#C9B8A3]">
                Tilt each collectible plate card to catch the etched foil details of our three most requested evening dishes.
              </p>
            </div>

            <div className="mt-14 grid grid-cols-1 justify-items-center gap-10 md:grid-cols-3">
              {SIGNATURE_CARDS.map((card) => (
                <article
                  key={card.id}
                  className="flex w-full max-w-[320px] flex-col items-center text-center"
                >
                  <HoloCard
                    image={card.image}
                    alt={card.alt}
                    preset={card.preset}
                    foilColor="#d8a852"
                    width={300}
                    tiltMax={12}
                    idle
                    edgeSparkle={0.6}
                    intensity={0.8}
                    radius={16}
                  />
                  <div className="mt-6">
                    <p className="text-[14px] text-[#C8913B]">
                      {card.course} · <span className="tabular-nums">{card.price}</span>
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl text-[#F5EBDD]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-[1.55] text-[#C9B8A3]">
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
          className="scroll-mt-20 overflow-hidden border-t border-[rgba(245,235,221,0.14)] bg-[#0F0B08] py-20 md:py-[104px]"
        >
          <div className="mx-auto max-w-[1200px] px-6 text-center">
            <p className="text-[14px] font-medium tracking-[0.14em] text-[#C8913B] uppercase">
              Moments Inside
            </p>
            <h2
              id="gallery-heading"
              className="section-heading mt-3 flex flex-wrap items-baseline justify-center gap-x-4 text-[#F5EBDD]"
            >
              <span>Evenings spent in</span>
              <RotatingText
                texts={['amber', 'warmth', 'conversation', 'candlelight']}
                effect="blur"
                staggerFrom="last"
                staggerDuration={0.02}
                rotationInterval={3100}
                pauseOnHover
                mainClassName="text-[#C8913B]"
              />
            </h2>
            <p className="mt-3 text-[16px] text-[#C9B8A3]">
              Tap to open, drag to spin
            </p>

            <div className="mt-14 py-10 sm:mt-20 sm:py-16">
              <RadialCarousel
                items={GALLERY_MOMENTS}
                radius={210}
                thumbnailSize={96}
                centerSize={360}
              />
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
          className="scroll-mt-20 border-t border-[rgba(245,235,221,0.14)] bg-[#0F0B08] py-20 md:py-[104px]"
        >
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="text-[14px] font-medium tracking-[0.14em] text-[#C8913B] uppercase">
                  Visit Us
                </p>
                <h2
                  id="visit-heading"
                  className="section-heading mt-3 flex flex-wrap items-baseline gap-x-4 text-[#F5EBDD]"
                >
                  <span>Find us on</span>
                  <RotatingText
                    texts={['Randolph', 'West Loop', 'Fulton']}
                    effect="slide"
                    staggerFrom="first"
                    staggerDuration={0.025}
                    rotationInterval={2700}
                    pauseOnHover
                    mainClassName="text-[#C8913B]"
                  />
                </h2>

                <div className="mt-8 space-y-6 text-[17px] text-[#C9B8A3]">
                  <div className="flex items-start gap-3.5">
                    <MapPin size={20} className="mt-1 shrink-0 text-[#C8913B]" aria-hidden="true" />
                    <div>
                      <p className="font-medium text-[#F5EBDD]">{RESTAURANT.address}</p>
                      <p className="mt-1.5 text-[15px] leading-[1.6] text-[#C9B8A3]">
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
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-[16px] border border-[rgba(245,235,221,0.2)] px-6 py-3 text-[16px] font-medium text-[#F5EBDD] transition-colors hover:border-[#C8913B] hover:text-[#C8913B]"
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
      <footer className="border-t border-[rgba(245,235,221,0.14)] bg-[#0F0B08] pt-16 pb-28 md:pb-14">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="border-b border-[rgba(245,235,221,0.14)] pb-10">
            <p className="font-display text-[clamp(44px,9vw,124px)] leading-[0.95] tracking-tight text-[#F5EBDD]">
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
    </div>
  );
}
