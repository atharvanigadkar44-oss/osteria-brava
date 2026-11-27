import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildReservationMailto,
  formatDisplayDate,
  validateReservationDraft,
} from './booking';

test('validateReservationDraft rejects empty required fields with clear messages', () => {
  const result = validateReservationDraft(
    { name: ' ', date: '', time: '', guests: '' },
    '2026-11-26'
  );
  assert.equal(result.valid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.date);
  assert.ok(result.errors.time);
  assert.ok(result.errors.guests);
});

test('validateReservationDraft rejects past dates relative to minDateIso', () => {
  const result = validateReservationDraft(
    {
      name: 'Elena Conti',
      date: '2026-11-20',
      time: '7:30 PM',
      guests: '2 Guests',
    },
    '2026-11-26'
  );
  assert.equal(result.valid, false);
  assert.equal(result.errors.date, 'Please select today or an upcoming date.');
});

test('validateReservationDraft passes on valid upcoming booking', () => {
  const result = validateReservationDraft(
    {
      name: 'Elena Conti',
      date: '2026-11-28',
      time: '7:30 PM',
      guests: '4 Guests',
    },
    '2026-11-26'
  );
  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
});

test('buildReservationMailto encodes subject and body with optional notes', () => {
  const href = buildReservationMailto('reservations@osteriabrava.com', 'Osteria Brava', {
    name: 'Marco Bellini',
    date: '2026-12-04',
    time: '8:00 PM',
    guests: '2 Guests',
    notes: 'Hearth counter if available',
  });
  assert.ok(href.startsWith('mailto:reservations@osteriabrava.com?subject='));
  const decoded = decodeURIComponent(href);
  assert.ok(decoded.includes('Marco Bellini'));
  assert.ok(decoded.includes('2026-12-04'));
  assert.ok(decoded.includes('8:00 PM'));
  assert.ok(decoded.includes('Hearth counter if available'));
});

test('formatDisplayDate formats ISO dates deterministically', () => {
  assert.equal(formatDisplayDate('2026-11-28'), 'Sat, Nov 28, 2026');
  assert.equal(formatDisplayDate('invalid'), 'invalid');
});
