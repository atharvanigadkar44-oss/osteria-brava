export interface ReservationDraft {
  name: string;
  contact: string;
  date: string;
  time: string;
  guests: string;
  notes?: string;
}

export type ReservationField = 'name' | 'contact' | 'date' | 'time' | 'guests';

export interface ReservationValidationResult {
  valid: boolean;
  errors: Partial<Record<ReservationField, string>>;
}

export interface BookingEnvConfig {
  bookingUrl?: string;
  formEndpoint?: string;
  bookingEmail: string;
  restaurantName: string;
}

export type ResolvedBookingAction =
  | {
      mode: 'provider';
      url: string;
    }
  | {
      mode: 'endpoint';
      endpoint: string;
      payload: {
        name: string;
        contact: string;
        date: string;
        time: string;
        guests: string;
        notes: string;
        restaurant: string;
      };
    }
  | {
      mode: 'mailto';
      href: string;
    };

export const SERVICE_TIMES = [
  '5:00 PM',
  '5:30 PM',
  '6:00 PM',
  '6:30 PM',
  '7:00 PM',
  '7:30 PM',
  '8:00 PM',
  '8:30 PM',
  '9:00 PM',
  '9:30 PM',
] as const;

export const LARGE_PARTY_OPTION = '13 or more: please call us';

export const GUEST_COUNTS = [
  '1 Guest',
  '2 Guests',
  '3 Guests',
  '4 Guests',
  '5 Guests',
  '6 Guests',
  '7 Guests',
  '8 Guests',
  '9 Guests',
  '10 Guests',
  '11 Guests',
  '12 Guests',
  LARGE_PARTY_OPTION,
] as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_CHARS_RE = /^[+\d\s().-]{7,24}$/;

export function isValidContact(contact: string): boolean {
  const trimmed = contact.trim();
  if (!trimmed) return false;
  if (EMAIL_RE.test(trimmed)) return true;
  if (PHONE_CHARS_RE.test(trimmed)) {
    const digits = trimmed.replace(/\D/g, '');
    return digits.length >= 7 && digits.length <= 15;
  }
  return false;
}

export function isLargePartySelection(guests: string): boolean {
  return guests === LARGE_PARTY_OPTION;
}

export function isMondayIso(isoDate: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return false;
  const [year, month, day] = isoDate.split('-').map(Number);
  const d = new Date(Date.UTC(year, month - 1, day));
  return d.getUTCDay() === 1;
}

export function getNextOpenDateIso(fromIso: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fromIso)) return fromIso;
  if (!isMondayIso(fromIso)) return fromIso;
  const [year, month, day] = fromIso.split('-').map(Number);
  const d = new Date(Date.UTC(year, month - 1, day + 1));
  return d.toISOString().slice(0, 10);
}

export function validateReservationDraft(
  draft: ReservationDraft,
  minDateIso?: string
): ReservationValidationResult {
  const errors: ReservationValidationResult['errors'] = {};

  if (!draft.name.trim() || draft.name.trim().length < 2) {
    errors.name = 'Please enter your full name for the reservation.';
  }

  if (!draft.contact.trim()) {
    errors.contact = 'Please enter an email address or phone number.';
  } else if (!isValidContact(draft.contact)) {
    errors.contact = 'Please enter a valid email address or 10-digit phone number.';
  }

  if (!draft.date.trim()) {
    errors.date = 'Please choose a dining date.';
  } else if (minDateIso && draft.date < minDateIso) {
    errors.date = 'Please select today or an upcoming date.';
  } else if (isMondayIso(draft.date)) {
    errors.date = 'We are closed Mondays for dough & stock prep. Please select Tuesday–Sunday.';
  }

  if (!draft.time.trim()) {
    errors.time = 'Please choose a seating time.';
  }

  if (!draft.guests.trim()) {
    errors.guests = 'Please select the party size.';
  } else if (isLargePartySelection(draft.guests)) {
    errors.guests = 'For parties of 13 or more, please call our host stand directly.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildReservationMailto(
  email: string,
  restaurantName: string,
  draft: ReservationDraft
): string {
  const cleanName = draft.name.trim();
  const cleanContact = draft.contact.trim();
  const subject = encodeURIComponent(
    `Table Request — ${cleanName} (${draft.date} at ${draft.time})`
  );
  const lines = [
    `Hello ${restaurantName} Concierge,`,
    '',
    'I would like to request a table with the following details:',
    `Name: ${cleanName}`,
    `Phone or Email: ${cleanContact}`,
    `Date: ${draft.date}`,
    `Seating Time: ${draft.time}`,
    `Party Size: ${draft.guests}`,
  ];
  if (draft.notes?.trim()) {
    lines.push(`Seating or Dietary Notes: ${draft.notes.trim()}`);
  }
  lines.push('', 'Thank you.');
  const body = encodeURIComponent(lines.join('\n'));
  return `mailto:${email}?subject=${subject}&body=${body}`;
}

export function resolveBookingAction(
  draft: ReservationDraft,
  config: BookingEnvConfig
): ResolvedBookingAction {
  const bookingUrl = config.bookingUrl?.trim();
  if (bookingUrl) {
    return { mode: 'provider', url: bookingUrl };
  }

  const formEndpoint = config.formEndpoint?.trim();
  if (formEndpoint) {
    return {
      mode: 'endpoint',
      endpoint: formEndpoint,
      payload: {
        name: draft.name.trim(),
        contact: draft.contact.trim(),
        date: draft.date,
        time: draft.time,
        guests: draft.guests,
        notes: draft.notes?.trim() ?? '',
        restaurant: config.restaurantName,
      },
    };
  }

  return {
    mode: 'mailto',
    href: buildReservationMailto(config.bookingEmail, config.restaurantName, draft),
  };
}

export function formatDisplayDate(isoDate: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return isoDate;
  const [year, month, day] = isoDate.split('-').map(Number);
  const d = new Date(Date.UTC(year, month - 1, day));
  return d.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
