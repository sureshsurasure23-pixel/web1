import {
  BookingServiceId,
  MENU_ITEMS,
  MenuCategory,
  MenuItem,
  PICKUP_TIME_SLOTS,
} from '../data/bakeryData';

export const BOOKING_CONSTRAINTS = {
  CUSTOMER_NAME_MIN: 2,
  CUSTOMER_NAME_MAX: 80,
  PHONE_MIN: 7,
  PHONE_MAX: 20,
  PHONE_PATTERN: /^[0-9+\-\s]{7,20}$/,
  NOTES_MAX: 400,
  DATE_PATTERN: /^\d{4}-\d{2}-\d{2}$/,
  CONFIRMATION_CODE_PATTERN: /^BLB-[A-Z0-9]{6}$/,
} as const;

export interface BookingDraft {
  serviceId: BookingServiceId;
  serviceTitle: string;
  pickupDate: string;
  timeSlot: string;
  customerName: string;
  phone: string;
  notes: string;
}

export interface BookingRecord extends BookingDraft {
  id: string;
  userId: string;
  confirmationCode: string;
  status: 'confirmed' | 'cancelled';
  createdAtLabel: string;
  savedToCloud: boolean;
}

export interface ValidationErrors {
  customerName?: string;
  phone?: string;
  pickupDate?: string;
  timeSlot?: string;
  notes?: string;
}

export interface PickupDateOption {
  value: string;
  dayShort: string;
  dateLabel: string;
  isToday: boolean;
}

export function filterMenuByCategory(
  category: MenuCategory,
  items: MenuItem[] = MENU_ITEMS,
): MenuItem[] {
  if (category === 'All') {
    return items;
  }
  return items.filter((item) => item.category === category);
}

export function formatIsoDateLocal(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function generateUpcomingDates(startDate: Date = new Date(), days = 5): PickupDateOption[] {
  const options: PickupDateOption[] = [];
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const monthNames = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ];

  for (let i = 0; i < days; i += 1) {
    const next = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate() + i);
    const value = formatIsoDateLocal(next);
    options.push({
      value,
      dayShort: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : dayNames[next.getDay()],
      dateLabel: `${next.getDate()} ${monthNames[next.getMonth()]}`,
      isToday: i === 0,
    });
  }
  return options;
}

export function generateConfirmationCode(randomFn: () => number = Math.random): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 6; i += 1) {
    const idx = Math.floor(randomFn() * alphabet.length);
    suffix += alphabet[Math.min(idx, alphabet.length - 1)];
  }
  return `BLB-${suffix}`;
}

export function getSlotAvailability(
  pickupDate: string,
  bookedSlotsForDate: string[],
): { slot: string; isBooked: boolean }[] {
  const bookedSet = new Set(bookedSlotsForDate);
  return PICKUP_TIME_SLOTS.map((slot) => ({
    slot,
    isBooked: bookedSet.has(`${pickupDate}|${slot}`) || bookedSet.has(slot),
  }));
}

export function validateBookingDraft(draft: BookingDraft): ValidationErrors {
  const errors: ValidationErrors = {};
  const trimmedName = draft.customerName.trim();
  const trimmedPhone = draft.phone.trim();
  const trimmedNotes = draft.notes.trim();

  if (trimmedName.length < BOOKING_CONSTRAINTS.CUSTOMER_NAME_MIN) {
    errors.customerName = 'Please enter your name (at least 2 characters).';
  } else if (trimmedName.length > BOOKING_CONSTRAINTS.CUSTOMER_NAME_MAX) {
    errors.customerName = 'Name must be 80 characters or fewer.';
  }

  if (!BOOKING_CONSTRAINTS.PHONE_PATTERN.test(trimmedPhone)) {
    errors.phone = 'Enter a valid phone number (7–20 digits, spaces, + or -).';
  }

  if (!BOOKING_CONSTRAINTS.DATE_PATTERN.test(draft.pickupDate)) {
    errors.pickupDate = 'Please choose a pickup date.';
  }

  if (!draft.timeSlot || draft.timeSlot.length < 4 || draft.timeSlot.length > 20) {
    errors.timeSlot = 'Please pick an open time slot.';
  }

  if (trimmedNotes.length > BOOKING_CONSTRAINTS.NOTES_MAX) {
    errors.notes = 'Notes must be 400 characters or fewer.';
  }

  return errors;
}

export function sanitizeBookingDraft(draft: BookingDraft): BookingDraft {
  return {
    serviceId: draft.serviceId,
    serviceTitle: draft.serviceTitle.trim().slice(0, 80),
    pickupDate: draft.pickupDate.trim().slice(0, 10),
    timeSlot: draft.timeSlot.trim().slice(0, 20),
    customerName: draft.customerName.trim().slice(0, BOOKING_CONSTRAINTS.CUSTOMER_NAME_MAX),
    phone: draft.phone.trim().slice(0, BOOKING_CONSTRAINTS.PHONE_MAX),
    notes: draft.notes.trim().slice(0, BOOKING_CONSTRAINTS.NOTES_MAX),
  };
}

export function buildBookingWhatsAppMessage(record: {
  confirmationCode: string;
  serviceTitle: string;
  pickupDate: string;
  timeSlot: string;
  customerName: string;
  notes?: string;
}): string {
  const parts = [
    `Hello Bengaluru Local Bakery!`,
    `Pickup Ref: ${record.confirmationCode}`,
    `Service: ${record.serviceTitle}`,
    `Date & Slot: ${record.pickupDate} at ${record.timeSlot}`,
    `Name: ${record.customerName}`,
  ];
  if (record.notes && record.notes.trim().length > 0) {
    parts.push(`Items / Notes: ${record.notes.trim()}`);
  }
  parts.push('Please confirm availability and pricing.');
  return parts.join('\n');
}
