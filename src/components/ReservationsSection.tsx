import React, { useMemo, useState } from 'react';
import {
  Calendar,
  Check,
  ChevronDown,
  Clock,
  ExternalLink,
  Phone,
  RotateCw,
  Users,
} from 'lucide-react';
import { HoloCard, RotatingText } from './ReactBitsTyped';
import { RESTAURANT } from '../data/restaurant';
import {
  GUEST_COUNTS,
  ReservationField,
  ResolvedBookingAction,
  SERVICE_TIMES,
  formatDisplayDate,
  getNextOpenDateIso,
  isLargePartySelection,
  resolveBookingAction,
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
  const defaultOpenDate = useMemo(() => getNextOpenDateIso(todayIso), [todayIso]);

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [date, setDate] = useState(defaultOpenDate);
  const [time, setTime] = useState<string>(SERVICE_TIMES[4]);
  const [guests, setGuests] = useState<string>(GUEST_COUNTS[1]);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Partial<Record<ReservationField, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedAction, setSubmittedAction] = useState<ResolvedBookingAction | null>(null);

  const largeParty = isLargePartySelection(guests);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);

    const draft = { name, contact, date, time, guests, notes };
    const validation = validateReservationDraft(draft, todayIso);
    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmittedAction(null);
      return;
    }

    setErrors({});
    const action = resolveBookingAction(draft, {
      bookingUrl: import.meta.env.VITE_BOOKING_URL,
      formEndpoint: import.meta.env.VITE_FORM_ENDPOINT,
      bookingEmail: import.meta.env.VITE_BOOKING_EMAIL || RESTAURANT.email,
      restaurantName: RESTAURANT.name,
    });

    if (action.mode === 'endpoint') {
      setIsSubmitting(true);
      try {
        const res = await fetch(action.endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(action.payload),
        });
        if (!res.ok) {
          throw new Error(`Request returned status ${res.status}`);
        }
        setSubmittedAction(action);
      } catch {
        setSubmitError(
          `We could not reach the online booking service right now. Please call ${RESTAURANT.phone} or email ${RESTAURANT.email}.`
        );
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    setSubmittedAction(action);
  };

  return (
    <section
      id="reservations"
      aria-labelledby="reservations-heading"
      className="scroll-mt-20 border-t border-[rgba(245,235,221,0.14)] bg-[#1A130E] py-[72px] md:py-[104px]"
    >
      <div className="mx-auto max-w-[1200px] px-5 md:px-6">
        <div className="max-w-3xl">
          <p className="text-[14px] font-medium tracking-[0.14em] text-[#C8913B] uppercase">
            Reservations &amp; Gifting
          </p>
          <h2
            id="reservations-heading"
            className="section-heading mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-[0.1em] text-[#F5EBDD]"
          >
            <span>Reserve an evening</span>
            <span className="basis-full md:basis-auto rotating-word-wrap">
              <RotatingText
                texts={['by the fire', 'in the cellar', 'at the bar', 'for two']}
                effect="scale"
                staggerFrom="center"
                staggerDuration={0.02}
                rotationInterval={3000}
                pauseOnHover
                mainClassName="text-[#C8913B]"
              />
            </span>
          </h2>
          <p className="mt-4 max-w-[60ch] text-[17px] leading-[1.65] text-[#C9B8A3] md:text-[18px] md:leading-[1.6]">
            Our dining room holds 58 seats around the white oak hearth. Request your preferred seating below or gift an embossed table invitation.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="rounded-[16px] border border-[rgba(245,235,221,0.14)] bg-[#0F0B08] p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-display text-2xl text-[#F5EBDD]">
              Request a Table
            </h3>
            <p className="mt-1.5 max-w-[60ch] text-[15px] text-[#C9B8A3]">
              Open Tuesday through Sunday from 5:00 PM. Closed Mondays for dough and stock preparation.
            </p>

            {submittedAction ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 rounded-[16px] border border-[#C8913B]/50 bg-[#1A130E] p-6"
              >
                <div className="flex items-start gap-3.5">
                  <Check size={22} className="mt-0.5 shrink-0 text-[#C8913B]" aria-hidden="true" />
                  <div className="flex-1">
                    <h4 className="font-display text-2xl text-[#F5EBDD]">
                      Reservation request prepared
                    </h4>
                    <p className="mt-2 text-[16px] text-[#F5EBDD]">
                      {name.trim()} · {contact.trim()}
                    </p>
                    <p className="mt-1 text-[15px] text-[#C9B8A3] tabular-nums">
                      {formatDisplayDate(date)} · {time} · {guests}
                    </p>
                    {notes.trim() && (
                      <p className="mt-1 text-[15px] text-[#C9B8A3]">
                        Notes: {notes.trim()}
                      </p>
                    )}

                    <p className="mt-4 max-w-[60ch] border-t border-[rgba(245,235,221,0.14)] pt-4 text-[15px] text-[#C9B8A3]">
                      This sends a reservation request. We will confirm by email or phone within 2 hours.
                    </p>

                    <div className="mt-5 flex flex-wrap gap-3">
                      {submittedAction.mode === 'provider' && (
                        <a
                          href={submittedAction.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-[48px] md:h-[52px] items-center gap-2 rounded-[16px] bg-[#C8913B] px-6 text-[16px] font-medium text-[#0F0B08] hover:bg-[#d7a14a]"
                        >
                          <span>Continue to Booking Partner</span>
                          <ExternalLink size={16} aria-hidden="true" />
                        </a>
                      )}
                      {submittedAction.mode === 'mailto' && (
                        <a
                          href={submittedAction.href}
                          className="inline-flex h-[48px] md:h-[52px] items-center gap-2 rounded-[16px] bg-[#C8913B] px-6 text-[16px] font-medium text-[#0F0B08] hover:bg-[#d7a14a]"
                        >
                          <span>Open Email Request</span>
                          <ExternalLink size={16} aria-hidden="true" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setSubmittedAction(null)}
                        className="inline-flex h-[48px] md:h-[52px] items-center rounded-[16px] border border-[rgba(245,235,221,0.2)] px-6 text-[16px] font-medium text-[#F5EBDD] hover:border-[#C8913B] hover:text-[#C8913B] cursor-pointer"
                      >
                        Edit request
                      </button>
                      <a
                        href={RESTAURANT.phoneHref}
                        className="inline-flex h-[48px] md:h-[52px] items-center rounded-[16px] border border-[rgba(245,235,221,0.14)] px-5 text-[15px] font-medium text-[#C9B8A3] hover:border-[#C8913B] hover:text-[#F5EBDD]"
                      >
                        Call {RESTAURANT.phone}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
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
                      aria-invalid={Boolean(errors.name)}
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
                      htmlFor="res-contact"
                      className="mb-2 block text-[15px] font-medium text-[#F5EBDD]"
                    >
                      Phone or Email
                    </label>
                    <input
                      id="res-contact"
                      type="text"
                      value={contact}
                      onChange={(e) => {
                        setContact(e.target.value);
                        if (errors.contact) setErrors((prev) => ({ ...prev, contact: undefined }));
                      }}
                      placeholder="elena@example.com or (312) 555-0142"
                      autoComplete="email"
                      aria-invalid={Boolean(errors.contact)}
                      className="h-12 w-full rounded-[16px] border border-[rgba(245,235,221,0.14)] bg-[#1A130E] px-4 text-[16px] text-[#F5EBDD] placeholder-[#C9B8A3]/50 focus:border-[#C8913B] focus:outline-none"
                    />
                    {errors.contact && (
                      <p role="alert" className="mt-1.5 text-[14px] text-[#E6A259]">
                        {errors.contact}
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
                      aria-invalid={Boolean(errors.date)}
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
                        onChange={(e) => {
                          setGuests(e.target.value);
                          if (errors.guests) setErrors((prev) => ({ ...prev, guests: undefined }));
                        }}
                        aria-invalid={Boolean(errors.guests)}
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
                    {errors.guests && (
                      <p role="alert" className="mt-1.5 text-[14px] text-[#E6A259]">
                        {errors.guests}
                      </p>
                    )}

                    {largeParty && (
                      <div className="mt-3 flex flex-col gap-3 rounded-[16px] border border-[#C8913B]/45 bg-[#1A130E] p-4 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-[15px] text-[#F5EBDD]">
                          For private cellar dinners or parties of 13 or more, please call our host desk.
                        </p>
                        <a
                          href={RESTAURANT.phoneHref}
                          className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-[16px] bg-[#C8913B] px-5 text-[15px] font-medium text-[#0F0B08] hover:bg-[#d7a14a]"
                        >
                          <Phone size={16} aria-hidden="true" />
                          <span>Call {RESTAURANT.phone}</span>
                        </a>
                      </div>
                    )}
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

                {submitError && (
                  <p role="alert" className="mt-4 rounded-[16px] border border-[#E6A259]/40 bg-[#1A130E] p-3 text-[14px] text-[#E6A259]">
                    {submitError}
                  </p>
                )}

                <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <MagneticButton
                    type="submit"
                    className="bg-[#C8913B] text-[#0F0B08] hover:bg-[#d7a14a]"
                  >
                    {isSubmitting ? 'Sending request...' : 'Send reservation request'}
                  </MagneticButton>
                  <span className="text-[14px] text-[#C9B8A3]">
                    Prefer to call?{' '}
                    <a
                      href={RESTAURANT.phoneHref}
                      className="text-[#F5EBDD] underline underline-offset-4 hover:text-[#C8913B]"
                    >
                      {RESTAURANT.phone}
                    </a>
                  </span>
                </div>

                <p className="mt-4 text-[14px] text-[#C9B8A3]">
                  This sends a reservation request. We will confirm by email or phone within 2 hours.
                </p>
              </form>
            )}
          </div>

          <div className="flex flex-col items-center rounded-[16px] border border-[rgba(245,235,221,0.14)] bg-[#0F0B08] p-6 text-center sm:p-8 lg:col-span-5">
            <p className="text-[14px] font-medium tracking-[0.14em] text-[#C8913B] uppercase">
              Collector Gift Card
            </p>
            <h3 className="mt-2 font-display text-2xl text-[#F5EBDD]">
              Give a Seat at the Hearth
            </h3>
            <p className="mt-2 max-w-[60ch] text-[15px] text-[#C9B8A3]">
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
                tiltMax={8}
                idle
                edgeSparkle={0.3}
                intensity={0.5}
                radius={16}
              />
            </div>

            <div className="flex flex-col items-center gap-4">
              <p className="inline-flex items-center gap-2 text-[14px] text-[#C9B8A3]">
                <RotateCw size={15} className="text-[#C8913B]" aria-hidden="true" />
                <span>Tap card to flip reverse filigree</span>
              </p>
              <a
                href={`mailto:${import.meta.env.VITE_BOOKING_EMAIL || RESTAURANT.email}?subject=${encodeURIComponent('Osteria Brava Gift Card Inquiry')}`}
                className="inline-flex h-12 md:h-[52px] items-center justify-center rounded-[16px] border border-[rgba(245,235,221,0.14)] px-6 text-[16px] font-medium text-[#F5EBDD] transition-colors hover:border-[#C8913B] hover:text-[#C8913B]"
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
