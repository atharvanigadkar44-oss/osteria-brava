export interface ReservationDraft {
  name: string;
  date: string;
  time: string;
  guests: string;
  notes?: string;
}

export interface ReservationValidationResult {
  valid: boolean;
  errors: Partial<Record<'name' | 'date' | 'time' | 'guests', string>>;
}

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

export const GUEST_COUNTS = [
  '1 Guest',
  '2 Guests',
  '3 Guests',
  '4 Guests',
  '5 Guests',
  '6 Guests',
  '7 Guests',
  '8 Guests (Chef Table)',
] as const;

export function validateReservationDraft(
  draft: ReservationDraft,
  minDateIso?: string
): ReservationValidationResult {
  const errors: ReservationValidationResult['errors'] = {};

  if (!draft.name.trim() || draft.name.trim().length < 2) {
    errors.name = 'Please enter your full name for the reservation.';
  }

  if (!draft.date.trim()) {
    errors.date = 'Please choose a dining date.';
  } else if (minDateIso && draft.date < minDateIso) {
    errors.date = 'Please select today or an upcoming date.';
  }

  if (!draft.time.trim()) {
    errors.time = 'Please choose a seating time.';
  }

  if (!draft.guests.trim()) {
    errors.guests = 'Please select the party size.';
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
  const subject = encodeURIComponent(
    `Table Request — ${cleanName} (${draft.date} at ${draft.time})`
  );
  const lines = [
    `Hello ${restaurantName} Concierge,`,
    '',
    'I would like to request a table with the following details:',
    `Name: ${cleanName}`,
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
