import test from 'node:test';
import assert from 'node:assert/strict';
import {
  LARGE_PARTY_OPTION,
  buildReservationMailto,
  formatDisplayDate,
  getNextOpenDateIso,
  isLargePartySelection,
  isMondayIso,
  isValidContact,
  resolveBookingAction,
  validateReservationDraft,
} from './booking';

test('validateReservationDraft rejects empty required fields with clear messages', () => {
  const result = validateReservationDraft(
    { name: ' ', contact: '', date: '', time: '', guests: '' },
    '2026-11-26'
  );
  assert.equal(result.valid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.contact);
  assert.ok(result.errors.date);
  assert.ok(result.errors.time);
  assert.ok(result.errors.guests);
});

test('isValidContact accepts valid emails and phone numbers and rejects invalid strings', () => {
  assert.equal(isValidContact('elena@example.com'), true);
  assert.equal(isValidContact('(312) 555-0194'), true);
  assert.equal(isValidContact('+1 312 555 0194'), true);
  assert.equal(isValidContact('abc'), false);
  assert.equal(isValidContact('12345'), false);
  assert.equal(isValidContact('bad@email'), false);
});

test('validateReservationDraft rejects past dates and Mondays', () => {
  const past = validateReservationDraft(
    {
      name: 'Elena Conti',
      contact: 'elena@example.com',
      date: '2026-11-20',
      time: '7:30 PM',
      guests: '2 Guests',
    },
    '2026-11-26'
  );
  assert.equal(past.valid, false);
  assert.equal(past.errors.date, 'Please select today or an upcoming date.');

  // 2026-11-30 is a Monday
  assert.equal(isMondayIso('2026-11-30'), true);
  assert.equal(getNextOpenDateIso('2026-11-30'), '2026-12-01');

  const monday = validateReservationDraft(
    {
      name: 'Elena Conti',
      contact: 'elena@example.com',
      date: '2026-11-30',
      time: '7:30 PM',
      guests: '2 Guests',
    },
    '2026-11-26'
  );
  assert.equal(monday.valid, false);
  assert.ok(monday.errors.date?.includes('closed Mondays'));
});

test('validateReservationDraft flags 13+ party size to call instead of submitting', () => {
  assert.equal(isLargePartySelection(LARGE_PARTY_OPTION), true);
  const result = validateReservationDraft(
    {
      name: 'Elena Conti',
      contact: '312-555-0142',
      date: '2026-11-28',
      time: '7:30 PM',
      guests: LARGE_PARTY_OPTION,
    },
    '2026-11-26'
  );
  assert.equal(result.valid, false);
  assert.ok(result.errors.guests?.includes('call'));
});

test('validateReservationDraft passes on valid upcoming Tue-Sun booking', () => {
  const result = validateReservationDraft(
    {
      name: 'Elena Conti',
      contact: 'elena@example.com',
      date: '2026-11-28',
      time: '7:30 PM',
      guests: '4 Guests',
    },
    '2026-11-26'
  );
  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
});

test('resolveBookingAction follows strict 3-tier priority: provider -> endpoint -> mailto', () => {
  const draft = {
    name: 'Marco Bellini',
    contact: 'marco@example.com',
    date: '2026-12-04',
    time: '8:00 PM',
    guests: '2 Guests',
    notes: 'Hearth counter',
  };

  const provider = resolveBookingAction(draft, {
    bookingUrl: 'https://resy.com/cities/chi/osteria-brava',
    formEndpoint: 'https://formspree.io/f/xyz',
    bookingEmail: 'reservations@osteriabrava.com',
    restaurantName: 'Osteria Brava',
  });
  assert.equal(provider.mode, 'provider');
  if (provider.mode === 'provider') {
    assert.equal(provider.url, 'https://resy.com/cities/chi/osteria-brava');
  }

  const endpoint = resolveBookingAction(draft, {
    bookingUrl: '',
    formEndpoint: 'https://formspree.io/f/xyz',
    bookingEmail: 'reservations@osteriabrava.com',
    restaurantName: 'Osteria Brava',
  });
  assert.equal(endpoint.mode, 'endpoint');
  if (endpoint.mode === 'endpoint') {
    assert.equal(endpoint.endpoint, 'https://formspree.io/f/xyz');
    assert.equal(endpoint.payload.contact, 'marco@example.com');
  }

  const mailto = resolveBookingAction(draft, {
    bookingUrl: '',
    formEndpoint: '',
    bookingEmail: 'reservations@osteriabrava.com',
    restaurantName: 'Osteria Brava',
  });
  assert.equal(mailto.mode, 'mailto');
  if (mailto.mode === 'mailto') {
    assert.ok(mailto.href.startsWith('mailto:reservations@osteriabrava.com?subject='));
    const decoded = decodeURIComponent(mailto.href);
    assert.ok(decoded.includes('Marco Bellini'));
    assert.ok(decoded.includes('marco@example.com'));
  }
});

test('buildReservationMailto encodes subject, contact, and optional notes', () => {
  const href = buildReservationMailto('reservations@osteriabrava.com', 'Osteria Brava', {
    name: 'Marco Bellini',
    contact: '(312) 555-0111',
    date: '2026-12-04',
    time: '8:00 PM',
    guests: '2 Guests',
    notes: 'Hearth counter if available',
  });
  assert.ok(href.startsWith('mailto:reservations@osteriabrava.com?subject='));
  const decoded = decodeURIComponent(href);
  assert.ok(decoded.includes('(312) 555-0111'));
  assert.ok(decoded.includes('Hearth counter if available'));
});

test('formatDisplayDate formats ISO dates deterministically', () => {
  assert.equal(formatDisplayDate('2026-11-28'), 'Sat, Nov 28, 2026');
  assert.equal(formatDisplayDate('invalid'), 'invalid');
});
