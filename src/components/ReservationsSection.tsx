import React, { useMemo, useState } from 'react';
import { Calendar, Check, ChevronDown, Clock, ExternalLink, RotateCw, Users } from 'lucide-react';
import { HoloCard, RotatingText } from './ReactBitsTyped';
import { RESTAURANT } from '../data/restaurant';
import {
  GUEST_COUNTS,
  SERVICE_TIMES,
  buildReservationMailto,
  formatDisplayDate,
  validateReservationDraft,
} from '../utils/booking';
import { MagneticButton } from './MotionPrimitives';

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export const ReservationsSection: React.FC = () => {
  const todayIso = useMemo(() => getTodayIso(), []);
  const [name, setName] = useState('');
  const [date, setDate] = useState(todayIso);
  const [time, setTime] = useState<string>(SERVICE_TIMES[4]);
  const [guests, setGuests] = useState<string>(GUEST_COUNTS[1]);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Partial<Record<'name' | 'date' | 'time' | 'guests', string>>>({});
  const [confirmedHref, setConfirmedHref] = useState<string | null>(null);

  const handleRequestTable = () => {
    const draft = { name, date, time, guests, notes };
    const validation = validateReservationDraft(draft, todayIso);
    if (!validation.valid) {
      setErrors(validation.errors);
      setConfirmedHref(null);
      return;
    }
    setErrors({});
    const href = buildReservationMailto(RESTAURANT.email, RESTAURANT.name, draft);
    setConfirmedHref(href);
  };

  return (
    <section
      id="reservations"
      aria-labelledby="reservations-heading"
      className="scroll-mt-20 border-t border-[rgba(245,235,221,0.14)] bg-[#1A130E] py-20 md:py-[104px]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="max-w-3xl">
          <p className="text-[14px] font-medium tracking-[0.14em] text-[#C8913B] uppercase">
            Reservations &amp; Gifting
          </p>
          <h2
            id="reservations-heading"
            className="section-heading mt-3 flex flex-wrap items-baseline gap-x-4 text-[#F5EBDD]"
          >
            <span>Reserve an evening</span>
            <RotatingText
              texts={['by the fire', 'in the cellar', 'at the bar', 'for two']}
              effect="scale"
              highlight
              highlightColor="#C8913B"
              staggerFrom="center"
              staggerDuration={0.02}
              rotationInterval={3000}
              pauseOnHover
            />
          </h2>
          <p className="mt-4 text-[18px] leading-[1.6] text-[#C9B8A3]">
            Our dining room holds 58 seats around the white oak hearth. Request your preferred seating below or gift an embossed table invitation.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="rounded-[16px] border border-[rgba(245,235,221,0.14)] bg-[#0F0B08] p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-display text-2xl text-[#F5EBDD]">
              Request a Table
            </h3>
            <p className="mt-1.5 text-[15px] text-[#C9B8A3]">
              Compose your reservation request to open directly in your mail client for immediate concierge confirmation.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label
                  htmlFor="res-name"
                  className="mb-2 block text-[15px] font-medium text-[#F5EBDD]"
                >
                  Guest Name
                </label>
                <input
                  id="res-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="Elena Conti"
                  autoComplete="name"
                  className="h-12 w-full rounded-[16px] border border-[rgba(245,235,221,0.14)] bg-[#1A130E] px-4 text-[16px] text-[#F5EBDD] placeholder-[#C9B8A3]/50 focus:border-[#C8913B] focus:outline-none"
                />
                {errors.name && (
                  <p role="alert" className="mt-1.5 text-[14px] text-[#E6A259]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="res-date"
                  className="mb-2 flex items-center gap-2 text-[15px] font-medium text-[#F5EBDD]"
                >
                  <Calendar size={16} className="text-[#C8913B]" aria-hidden="true" />
                  <span>Date</span>
                </label>
                <input
                  id="res-date"
                  type="date"
                  min={todayIso}
                  value={date}
                  onChange={(e) => {
                    setDate(e.target.value);
                    if (errors.date) setErrors((prev) => ({ ...prev, date: undefined }));
                  }}
                  className="h-12 w-full rounded-[16px] border border-[rgba(245,235,221,0.14)] bg-[#1A130E] px-4 text-[16px] text-[#F5EBDD] tabular-nums focus:border-[#C8913B] focus:outline-none [color-scheme:dark]"
                />
                {errors.date && (
                  <p role="alert" className="mt-1.5 text-[14px] text-[#E6A259]">
                    {errors.date}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="res-time"
                  className="mb-2 flex items-center gap-2 text-[15px] font-medium text-[#F5EBDD]"
                >
                  <Clock size={16} className="text-[#C8913B]" aria-hidden="true" />
                  <span>Seating Time</span>
                </label>
                <div className="relative">
                  <select
                    id="res-time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="h-12 w-full appearance-none rounded-[16px] border border-[rgba(245,235,221,0.14)] bg-[#1A130E] pr-11 pl-4 text-[16px] text-[#F5EBDD] tabular-nums focus:border-[#C8913B] focus:outline-none"
                  >
                    {SERVICE_TIMES.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={18}
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-[#C9B8A3]"
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="res-guests"
                  className="mb-2 flex items-center gap-2 text-[15px] font-medium text-[#F5EBDD]"
                >
                  <Users size={16} className="text-[#C8913B]" aria-hidden="true" />
                  <span>Party Size</span>
                </label>
                <div className="relative">
                  <select
                    id="res-guests"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="h-12 w-full appearance-none rounded-[16px] border border-[rgba(245,235,221,0.14)] bg-[#1A130E] pr-11 pl-4 text-[16px] text-[#F5EBDD] tabular-nums focus:border-[#C8913B] focus:outline-none"
                  >
                    {GUEST_COUNTS.map((count) => (
                      <option key={count} value={count}>
                        {count}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={18}
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-[#C9B8A3]"
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="res-notes"
                  className="mb-2 block text-[15px] font-medium text-[#F5EBDD]"
                >
                  Seating Preference or Dietary Notes (optional)
                </label>
                <input
                  id="res-notes"
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Hearth counter, cellar table, or allergy notes"
                  className="h-12 w-full rounded-[16px] border border-[rgba(245,235,221,0.14)] bg-[#1A130E] px-4 text-[16px] text-[#F5EBDD] placeholder-[#C9B8A3]/50 focus:border-[#C8913B] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <MagneticButton
                onClick={handleRequestTable}
                className="bg-[#C8913B] text-[#0F0B08] hover:bg-[#d7a14a]"
              >
                Prepare Table Request
              </MagneticButton>
              <span className="text-[14px] text-[#C9B8A3]">
                Or call host stand at{' '}
                <a
                  href={RESTAURANT.phoneHref}
                  className="text-[#F5EBDD] underline underline-offset-4 hover:text-[#C8913B]"
                >
                  {RESTAURANT.phone}
                </a>
              </span>
            </div>

            {confirmedHref && (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 rounded-[16px] border border-[#C8913B]/50 bg-[#1A130E] p-5"
              >
                <div className="flex items-start gap-3">
                  <Check size={20} className="mt-0.5 shrink-0 text-[#C8913B]" aria-hidden="true" />
                  <div className="flex-1">
                    <p className="text-[16px] font-medium text-[#F5EBDD]">
                      Reservation request ready for {name.trim()}
                    </p>
                    <p className="mt-1 text-[15px] text-[#C9B8A3]">
                      {formatDisplayDate(date)} · {time} · {guests}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <a
                        href={confirmedHref}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-[16px] bg-[#C8913B] px-5 py-2.5 text-[15px] font-medium text-[#0F0B08] hover:bg-[#d7a14a]"
                      >
                        <span>Open Email Request</span>
                        <ExternalLink size={16} aria-hidden="true" />
                      </a>
                      <a
                        href={RESTAURANT.phoneHref}
                        className="inline-flex min-h-[44px] items-center rounded-[16px] border border-[rgba(245,235,221,0.14)] px-5 py-2.5 text-[15px] font-medium text-[#F5EBDD] hover:border-[#C8913B]"
                      >
                        Call {RESTAURANT.phone}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col items-center rounded-[16px] border border-[rgba(245,235,221,0.14)] bg-[#0F0B08] p-6 text-center sm:p-8 lg:col-span-5">
            <p className="text-[14px] font-medium tracking-[0.14em] text-[#C8913B] uppercase">
              Collector Gift Card
            </p>
            <h3 className="mt-2 font-display text-2xl text-[#F5EBDD]">
              Give a Seat at the Hearth
            </h3>
            <p className="mt-2 max-w-sm text-[15px] text-[#C9B8A3]">
              Embossed foil keepsake card presented in a wax-sealed linen sleeve. Click or press Enter to inspect both sides.
            </p>

            <div className="my-7 flex justify-center">
              <HoloCard
                image="/cards/gift-front.jpg"
                backImage="/cards/gift-back.jpg"
                alt="Osteria Brava embossed gold dining gift card — click to flip"
                preset="gold"
                foilColor="#d8a852"
                width={280}
                tiltMax={12}
                idle
                edgeSparkle={0.6}
                intensity={0.8}
                radius={16}
              />
            </div>

            <div className="flex flex-col items-center gap-4">
              <p className="inline-flex items-center gap-2 text-[14px] text-[#C9B8A3]">
                <RotateCw size={15} className="text-[#C8913B]" aria-hidden="true" />
                <span>Tap card to flip reverse filigree</span>
              </p>
              <a
                href={`mailto:${RESTAURANT.email}?subject=${encodeURIComponent('Osteria Brava Gift Card Inquiry')}`}
                className="inline-flex min-h-[44px] items-center justify-center rounded-[16px] border border-[rgba(245,235,221,0.14)] px-6 py-2.5 text-[15px] font-medium text-[#F5EBDD] transition-colors hover:border-[#C8913B] hover:text-[#C8913B]"
              >
                Order Gift Card via Concierge
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
