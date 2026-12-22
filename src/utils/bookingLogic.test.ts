import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BOOKING_CONSTRAINTS,
  buildBookingWhatsAppMessage,
  filterMenuByCategory,
  generateConfirmationCode,
  generateUpcomingDates,
  getSlotAvailability,
  sanitizeBookingDraft,
  validateBookingDraft,
} from './bookingLogic';

test('filterMenuByCategory returns all items for All and matching subset for categories', () => {
  const all = filterMenuByCategory('All');
  assert.equal(all.length, 9);

  const breads = filterMenuByCategory('Breads');
  assert.deepEqual(
    breads.map((i) => i.name),
    ['Plain Bread', 'Aloo Bun', 'Garlic Bun'],
  );

  const snacks = filterMenuByCategory('Snacks');
  assert.deepEqual(
    snacks.map((i) => i.name),
    ['Crispy Samosas', 'Vegetable Puffs'],
  );

  const biscuits = filterMenuByCategory('Biscuits & Cookies');
  assert.deepEqual(
    biscuits.map((i) => i.name),
    ['Assorted Biscuits', 'Cookies'],
  );

  const specials = filterMenuByCategory('Bakery Specials');
  assert.deepEqual(
    specials.map((i) => i.name),
    ['Fresh Cream Buns', 'Dil Pasand'],
  );
});

test('generateUpcomingDates creates sequential dates starting with Today and Tomorrow', () => {
  const base = new Date(2026, 11, 21); // Dec 21, 2026
  const dates = generateUpcomingDates(base, 4);
  assert.equal(dates.length, 4);
  assert.equal(dates[0].value, '2026-12-21');
  assert.equal(dates[0].dayShort, 'Today');
  assert.equal(dates[0].isToday, true);
  assert.equal(dates[1].dayShort, 'Tomorrow');
  assert.equal(dates[3].value, '2026-12-24');
});

test('generateConfirmationCode matches blueprint pattern BLB-[A-Z0-9]{6}', () => {
  const code = generateConfirmationCode(() => 0.42);
  assert.equal(code.length, 10);
  assert.match(code, BOOKING_CONSTRAINTS.CONFIRMATION_CODE_PATTERN);
});

test('getSlotAvailability marks booked slots correctly for a date', () => {
  const slots = getSlotAvailability('2026-12-21', ['2026-12-21|04:30 PM', '06:30 PM']);
  const slot430 = slots.find((s) => s.slot === '04:30 PM');
  const slot630 = slots.find((s) => s.slot === '06:30 PM');
  const slot1030 = slots.find((s) => s.slot === '10:30 AM');
  assert.equal(slot430?.isBooked, true);
  assert.equal(slot630?.isBooked, true);
  assert.equal(slot1030?.isBooked, false);
});

test('validateBookingDraft flags invalid inputs and accepts valid payload', () => {
  const invalidErrors = validateBookingDraft({
    serviceId: 'takeaway-pickup',
    serviceTitle: 'Takeaway Pickup Slot',
    pickupDate: 'bad-date',
    timeSlot: '',
    customerName: 'A',
    phone: '123',
    notes: 'x'.repeat(405),
  });
  assert.ok(invalidErrors.customerName);
  assert.ok(invalidErrors.phone);
  assert.ok(invalidErrors.pickupDate);
  assert.ok(invalidErrors.timeSlot);
  assert.ok(invalidErrors.notes);

  const validErrors = validateBookingDraft({
    serviceId: 'takeaway-pickup',
    serviceTitle: 'Takeaway Pickup Slot',
    pickupDate: '2026-12-22',
    timeSlot: '05:30 PM',
    customerName: 'Kiran Rao',
    phone: '098882 81681',
    notes: '2 fresh cream buns and 4 crispy samosas',
  });
  assert.deepEqual(validErrors, {});
});

test('sanitizeBookingDraft trims and enforces blueprint length bounds', () => {
  const sanitized = sanitizeBookingDraft({
    serviceId: 'bulk-snacks',
    serviceTitle: '  Bulk Snack Enquiry  ',
    pickupDate: '2026-12-22',
    timeSlot: ' 04:30 PM ',
    customerName: '  Anita  ',
    phone: ' +91 98882 81681 ',
    notes: 'y'.repeat(500),
  });
  assert.equal(sanitized.serviceTitle, 'Bulk Snack Enquiry');
  assert.equal(sanitized.customerName, 'Anita');
  assert.equal(sanitized.notes.length, BOOKING_CONSTRAINTS.NOTES_MAX);
});

test('buildBookingWhatsAppMessage includes reference, date, slot, and notes', () => {
  const message = buildBookingWhatsAppMessage({
    confirmationCode: 'BLB-ABC234',
    serviceTitle: 'Takeaway Pickup Slot',
    pickupDate: '2026-12-22',
    timeSlot: '05:30 PM',
    customerName: 'Meera',
    notes: 'Plain bread + garlic bun',
  });
  assert.ok(message.includes('BLB-ABC234'));
  assert.ok(message.includes('2026-12-22 at 05:30 PM'));
  assert.ok(message.includes('Plain bread + garlic bun'));
});
