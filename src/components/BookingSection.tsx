import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  CalendarDays,
  CheckCircle2,
  Clock,
  LogIn,
  LogOut,
  MessageCircle,
  Trash2,
} from 'lucide-react';
import type { User } from 'firebase/auth';
import {
  BOOKING_SERVICES,
  BookingServiceId,
  buildWhatsAppUrl,
} from '../data/bakeryData';
import {
  BOOKING_CONSTRAINTS,
  BookingRecord,
  ValidationErrors,
  buildBookingWhatsAppMessage,
  generateConfirmationCode,
  generateUpcomingDates,
  getSlotAvailability,
  sanitizeBookingDraft,
  validateBookingDraft,
} from '../utils/bookingLogic';
import {
  cancelCloudBooking,
  createCloudBooking,
  listUserBookings,
} from '../lib/bookingsService';
import { signInWithGoogle, signOutCustomer } from '../lib/firebase';

interface BookingSectionProps {
  user: User | null;
  authReady: boolean;
}

export function BookingSection({ user, authReady }: BookingSectionProps) {
  const dateOptions = useMemo(() => generateUpcomingDates(new Date(), 5), []);

  const [serviceId, setServiceId] = useState<BookingServiceId>('takeaway-pickup');
  const [pickupDate, setPickupDate] = useState<string>(dateOptions[0]?.value ?? '');
  const [timeSlot, setTimeSlot] = useState<string>('05:30 PM');
  const [customerName, setCustomerName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [notes, setNotes] = useState<string>('');

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submitError, setSubmitError] = useState<string>('');
  const [authError, setAuthError] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [signingIn, setSigningIn] = useState<boolean>(false);
  const [loadingBookings, setLoadingBookings] = useState<boolean>(false);
  const [cancellingId, setCancellingId] = useState<string | null>(null);

  const [savedBookings, setSavedBookings] = useState<BookingRecord[]>([]);
  const [guestBookings, setGuestBookings] = useState<BookingRecord[]>([]);
  const [confirmedBooking, setConfirmedBooking] = useState<BookingRecord | null>(null);

  const selectedService =
    BOOKING_SERVICES.find((s) => s.id === serviceId) || BOOKING_SERVICES[0];

  // Pre-fill display name once when signing in if empty
  useEffect(() => {
    if (user?.displayName && customerName.trim().length === 0) {
      setCustomerName(user.displayName.slice(0, BOOKING_CONSTRAINTS.CUSTOMER_NAME_MAX));
    }
  }, [user, customerName]);

  // Load authenticated user's bookings from Firestore
  useEffect(() => {
    if (!authReady) return;
    if (!user) {
      setSavedBookings([]);
      return;
    }

    let active = true;
    setLoadingBookings(true);
    setSubmitError('');

    listUserBookings(user.uid)
      .then((items) => {
        if (active) setSavedBookings(items);
      })
      .catch((err) => {
        if (active) {
          console.error(err);
          setSubmitError('Unable to load your saved pickup reservations right now.');
        }
      })
      .finally(() => {
        if (active) setLoadingBookings(false);
      });

    return () => {
      active = false;
    };
  }, [authReady, user]);

  const allBookings = user ? savedBookings : guestBookings;

  const bookedSlotsForDate = useMemo(() => {
    return allBookings
      .filter((b) => b.status === 'confirmed' && b.pickupDate === pickupDate)
      .map((b) => `${b.pickupDate}|${b.timeSlot}`);
  }, [allBookings, pickupDate]);

  const slotOptions = useMemo(
    () => getSlotAvailability(pickupDate, bookedSlotsForDate),
    [pickupDate, bookedSlotsForDate],
  );

  // If the currently chosen slot becomes booked after switching dates, clear it
  useEffect(() => {
    const match = slotOptions.find((s) => s.slot === timeSlot);
    if (match && match.isBooked) {
      const nextOpen = slotOptions.find((s) => !s.isBooked);
      setTimeSlot(nextOpen ? nextOpen.slot : '');
    }
  }, [slotOptions, timeSlot]);

  const handleGoogleSignIn = async () => {
    setAuthError('');
    setSigningIn(true);
    try {
      await signInWithGoogle();
    } catch (err) {
      console.error(err);
      setAuthError('Google sign-in could not be completed. You can still reserve a slot or confirm via WhatsApp.');
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    setAuthError('');
    try {
      await signOutCustomer();
    } catch (err) {
      console.error(err);
      setAuthError('Could not sign out right now.');
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError('');

    const draft = sanitizeBookingDraft({
      serviceId: selectedService.id,
      serviceTitle: selectedService.title,
      pickupDate,
      timeSlot,
      customerName,
      phone,
      notes,
    });

    const validationErrors = validateBookingDraft(draft);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const slotTaken = bookedSlotsForDate.includes(`${draft.pickupDate}|${draft.timeSlot}`);
    if (slotTaken) {
      setErrors({ timeSlot: 'You already have a reservation at this slot. Please pick another time.' });
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      if (user) {
        const record = await createCloudBooking(draft);
        setSavedBookings((prev) => [record, ...prev]);
        setConfirmedBooking(record);
      } else {
        const localRecord: BookingRecord = {
          ...draft,
          id: `local_${Date.now()}`,
          userId: 'guest',
          confirmationCode: generateConfirmationCode(),
          status: 'confirmed',
          createdAtLabel: 'Just now',
          savedToCloud: false,
        };
        setGuestBookings((prev) => [localRecord, ...prev]);
        setConfirmedBooking(localRecord);
      }
      setNotes('');
    } catch (err) {
      console.error(err);
      setSubmitError('Could not save your booking to your account. Please try again or confirm directly on WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancelBooking = async (record: BookingRecord) => {
    setCancellingId(record.id);
    setSubmitError('');
    try {
      if (record.savedToCloud && user) {
        await cancelCloudBooking(record.id);
        setSavedBookings((prev) =>
          prev.map((item) => (item.id === record.id ? { ...item, status: 'cancelled' } : item)),
        );
      } else {
        setGuestBookings((prev) =>
          prev.map((item) => (item.id === record.id ? { ...item, status: 'cancelled' } : item)),
        );
      }
      if (confirmedBooking?.id === record.id) {
        setConfirmedBooking({ ...confirmedBooking, status: 'cancelled' });
      }
    } catch (err) {
      console.error(err);
      setSubmitError('Could not cancel this reservation right now.');
    } finally {
      setCancellingId(null);
    }
  };

  const resetForNewBooking = () => {
    setConfirmedBooking(null);
    setSubmitError('');
    const firstOpen = slotOptions.find((s) => !s.isBooked);
    if (firstOpen) setTimeSlot(firstOpen.slot);
  };

  const confirmedWhatsAppUrl = confirmedBooking
    ? buildWhatsAppUrl(buildBookingWhatsAppMessage(confirmedBooking))
    : buildWhatsAppUrl();

  return (
    <section
      id="booking"
      className="py-20 lg:py-24 bg-[#F2EAE0] border-y border-[#E4D7C8]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header + Account Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DFCEB9]">
          <div className="max-w-xl">
            <p className="text-xs font-semibold text-[#8C5913] tracking-wide mb-2">
              Counter Pickup Booking
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#2C1B12] tracking-tight">
              Pick a Service & Reserve a Time Slot
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#664D3E] leading-relaxed">
              Choose your bakery service, browse open pickup windows until 8:30 PM, and receive an instant confirmation reference. No online payment required.
            </p>
          </div>

          {/* Auth control */}
          <div className="flex flex-col sm:items-end gap-1.5 shrink-0">
            {user ? (
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-xs font-semibold text-[#2C1B12]">
                    {user.displayName || 'Signed in customer'}
                  </p>
                  <p className="text-xs text-[#664D3E]">Bookings sync to your account</p>
                </div>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#CBB69D] bg-[#FAF6F0] text-xs font-semibold text-[#2C1B12] hover:bg-[#FFFFFF] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                  Sign out
                </button>
              </div>
            ) : (
              <button
                type="button"
                disabled={!authReady || signingIn}
                onClick={handleGoogleSignIn}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#2C1B12] bg-[#FAF6F0] text-xs font-semibold text-[#2C1B12] hover:bg-[#2C1B12] hover:text-[#FAF6F0] transition-colors whitespace-nowrap cursor-pointer disabled:opacity-60"
              >
                <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
                {signingIn ? 'Signing in...' : 'Sign in with Google to Save'}
              </button>
            )}
            {authError && (
              <p className="text-xs text-[#9A2C2C]" role="alert">
                {authError}
              </p>
            )}
          </div>
        </div>

        {/* Main 2-column Booking Layout */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Service Selection & Confirmation/Form */}
          <div className="lg:col-span-7 space-y-8">
            {confirmedBooking ? (
              <div
                data-testid="booking-confirmation"
                className="bg-[#FFFDFA] border border-[#DFCEB9] rounded-xl p-6 sm:p-8 animate-fade-rise"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-[#1D7A46] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold text-[#1D7A46] tracking-wide">
                      {confirmedBooking.status === 'cancelled'
                        ? 'Reservation Cancelled'
                        : 'Instant Confirmation'}
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-[#2C1B12] mt-1">
                      {confirmedBooking.status === 'cancelled'
                        ? 'This pickup slot has been cancelled'
                        : `Slot Reserved — ${confirmedBooking.confirmationCode}`}
                    </h3>
                    <p className="mt-2 text-sm text-[#664D3E]">
                      {confirmedBooking.savedToCloud
                        ? 'Saved to your signed-in account. Share your reference on WhatsApp if you would like price confirmation in advance.'
                        : 'Your pickup reference is ready. Send it on WhatsApp so our counter team can note your order.'}
                    </p>
                  </div>
                </div>

                <dl className="mt-6 pt-6 border-t border-[#E4D7C8] grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <dt className="text-xs text-[#664D3E]">Reference Code</dt>
                    <dd className="mt-0.5 font-semibold text-[#2C1B12] tabular-nums">
                      {confirmedBooking.confirmationCode}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#664D3E]">Service</dt>
                    <dd className="mt-0.5 font-semibold text-[#2C1B12]">
                      {confirmedBooking.serviceTitle}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#664D3E]">Date & Time Slot</dt>
                    <dd className="mt-0.5 font-semibold text-[#2C1B12] tabular-nums">
                      {confirmedBooking.pickupDate} · {confirmedBooking.timeSlot}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#664D3E]">Customer & Phone</dt>
                    <dd className="mt-0.5 font-semibold text-[#2C1B12]">
                      {confirmedBooking.customerName} · {confirmedBooking.phone}
                    </dd>
                  </div>
                  {confirmedBooking.notes && (
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-[#664D3E]">Items / Notes</dt>
                      <dd className="mt-0.5 text-[#2C1B12]">{confirmedBooking.notes}</dd>
                    </div>
                  )}
                </dl>

                <div className="mt-7 flex flex-col sm:flex-row gap-3">
                  <a
                    href={confirmedWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#1D7A46] text-[#FFFFFF] text-sm font-semibold hover:bg-[#166237] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    Send Confirmation on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={resetForNewBooking}
                    className="inline-flex items-center justify-center px-5 py-3 rounded-lg border border-[#CBB69D] bg-[#FAF6F0] text-[#2C1B12] text-sm font-semibold hover:bg-[#FFFFFF] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Book Another Slot
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-[#FFFDFA] border border-[#DFCEB9] rounded-xl p-6 sm:p-8 space-y-8"
              >
                {/* Step 1: Service Picker */}
                <fieldset>
                  <legend className="text-sm font-semibold text-[#2C1B12] mb-3">
                    1. Choose a Service
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {BOOKING_SERVICES.map((service) => {
                      const active = service.id === serviceId;
                      return (
                        <button
                          key={service.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setServiceId(service.id)}
                          className={`text-left p-4 rounded-lg border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C2852C] ${
                            active
                              ? 'border-[#2C1B12] bg-[#FAF6F0]'
                              : 'border-[#E4D7C8] bg-[#FFFDFA] hover:border-[#CBB69D]'
                          }`}
                        >
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="text-sm font-semibold text-[#2C1B12]">
                              {service.title}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-[#664D3E] leading-relaxed">
                            {service.summary}
                          </p>
                          <p className="mt-2.5 text-xs text-[#8C5913] font-medium">
                            {service.durationLabel} <span aria-hidden="true">·</span>{' '}
                            {service.availabilityNote}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Step 2: Date Picker */}
                <fieldset>
                  <legend className="text-sm font-semibold text-[#2C1B12] mb-3 flex items-center gap-2">
                    <CalendarDays className="w-4 h-4 text-[#8C5913]" aria-hidden="true" />
                    2. Select Pickup Date
                  </legend>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                    {dateOptions.map((option) => {
                      const active = option.value === pickupDate;
                      return (
                        <button
                          key={option.value}
                          type="button"
                          aria-pressed={active}
                          onClick={() => {
                            setPickupDate(option.value);
                            setErrors((prev) => ({ ...prev, pickupDate: undefined }));
                          }}
                          className={`py-3 px-2 rounded-lg border text-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C2852C] ${
                            active
                              ? 'bg-[#2C1B12] text-[#FAF6F0] border-[#2C1B12]'
                              : 'bg-[#FAF6F0] text-[#2C1B12] border-[#E4D7C8] hover:border-[#CBB69D]'
                          }`}
                        >
                          <span className="block text-xs font-medium opacity-85">
                            {option.dayShort}
                          </span>
                          <span className="block text-sm font-semibold mt-0.5 tabular-nums">
                            {option.dateLabel}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  {errors.pickupDate && (
                    <p className="mt-2 text-xs text-[#9A2C2C]" role="alert">
                      {errors.pickupDate}
                    </p>
                  )}
                </fieldset>

                {/* Step 3: Time Slot Grid */}
                <fieldset>
                  <legend className="text-sm font-semibold text-[#2C1B12] mb-1 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#8C5913]" aria-hidden="true" />
                    3. Browse Open Time Slots
                  </legend>
                  <p className="text-xs text-[#664D3E] mb-3">
                    Listing notes open until 8:30 PM. Final batch readiness is confirmed at pickup or via WhatsApp.
                  </p>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                    {slotOptions.map(({ slot, isBooked }) => {
                      const active = slot === timeSlot && !isBooked;
                      return (
                        <button
                          key={slot}
                          type="button"
                          disabled={isBooked}
                          aria-pressed={active}
                          onClick={() => {
                            setTimeSlot(slot);
                            setErrors((prev) => ({ ...prev, timeSlot: undefined }));
                          }}
                          className={`py-2.5 px-2 rounded-lg border text-xs font-semibold tabular-nums transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#C2852C] ${
                            isBooked
                              ? 'bg-[#EFE6DA] text-[#9A8778] border-[#E4D7C8] line-through cursor-not-allowed'
                              : active
                              ? 'bg-[#C2852C] text-[#FFFFFF] border-[#C2852C] cursor-pointer'
                              : 'bg-[#FAF6F0] text-[#2C1B12] border-[#E4D7C8] hover:border-[#C2852C] cursor-pointer'
                          }`}
                        >
                          {isBooked ? `${slot} (Booked)` : slot}
                        </button>
                      );
                    })}
                  </div>
                  {errors.timeSlot && (
                    <p className="mt-2 text-xs text-[#9A2C2C]" role="alert">
                      {errors.timeSlot}
                    </p>
                  )}
                </fieldset>

                {/* Step 4: Customer Details */}
                <div className="space-y-4 pt-2 border-t border-[#E4D7C8]">
                  <p className="text-sm font-semibold text-[#2C1B12] pt-2">
                    4. Your Contact Details
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-xs font-medium text-[#2C1B12] mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="booking-name"
                        name="customerName"
                        type="text"
                        required
                        maxLength={BOOKING_CONSTRAINTS.CUSTOMER_NAME_MAX}
                        value={customerName}
                        onChange={(e) => {
                          setCustomerName(e.target.value);
                          if (errors.customerName) {
                            setErrors((prev) => ({ ...prev, customerName: undefined }));
                          }
                        }}
                        placeholder="e.g. Rohan Kumar"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4C3AE] bg-[#FAF6F0] text-sm text-[#2C1B12] placeholder:text-[#8C7564] focus:outline-none focus:border-[#2C1B12] focus:bg-[#FFFFFF]"
                      />
                      {errors.customerName && (
                        <p className="mt-1 text-xs text-[#9A2C2C]" role="alert">
                          {errors.customerName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs font-medium text-[#2C1B12] mb-1.5"
                      >
                        Phone Number
                      </label>
                      <input
                        id="booking-phone"
                        name="phone"
                        type="tel"
                        required
                        maxLength={BOOKING_CONSTRAINTS.PHONE_MAX}
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) {
                            setErrors((prev) => ({ ...prev, phone: undefined }));
                          }
                        }}
                        placeholder="e.g. 98882 81681"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4C3AE] bg-[#FAF6F0] text-sm text-[#2C1B12] placeholder:text-[#8C7564] focus:outline-none focus:border-[#2C1B12] focus:bg-[#FFFFFF] tabular-nums"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-[#9A2C2C]" role="alert">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="block text-xs font-medium text-[#2C1B12] mb-1.5"
                    >
                      Items or Notes (Optional)
                    </label>
                    <textarea
                      id="booking-notes"
                      name="notes"
                      rows={3}
                      maxLength={BOOKING_CONSTRAINTS.NOTES_MAX}
                      value={notes}
                      onChange={(e) => {
                        setNotes(e.target.value);
                        if (errors.notes) {
                          setErrors((prev) => ({ ...prev, notes: undefined }));
                        }
                      }}
                      placeholder="e.g. 2 fresh cream buns, 4 crispy samosas, 1 plain bread"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4C3AE] bg-[#FAF6F0] text-sm text-[#2C1B12] placeholder:text-[#8C7564] focus:outline-none focus:border-[#2C1B12] focus:bg-[#FFFFFF] resize-y"
                    />
                    <div className="mt-1 flex justify-between text-xs text-[#664D3E]">
                      <span>{errors.notes ? errors.notes : 'Contact us for exact prices'}</span>
                      <span className="tabular-nums">
                        {notes.length}/{BOOKING_CONSTRAINTS.NOTES_MAX}
                      </span>
                    </div>
                  </div>
                </div>

                {submitError && (
                  <p className="text-xs text-[#9A2C2C] font-medium" role="alert">
                    {submitError}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-[#664D3E]">
                    Selected: <strong className="text-[#2C1B12]">{selectedService.title}</strong>
                    {timeSlot && (
                      <>
                        {' '}
                        <span aria-hidden="true">·</span>{' '}
                        <span className="tabular-nums">{pickupDate} at {timeSlot}</span>
                      </>
                    )}
                  </p>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-[#2C1B12] text-[#FAF6F0] text-sm font-semibold hover:bg-[#432B1E] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
                  >
                    {submitting ? 'Confirming...' : 'Confirm Pickup Slot'}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right: Summary & Saved Reservations */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-[#FFFDFA] border border-[#DFCEB9] rounded-xl p-6">
              <h3 className="font-display text-xl font-semibold text-[#2C1B12]">
                My Reservations
              </h3>
              <p className="mt-1 text-xs text-[#664D3E]">
                {user
                  ? 'Your confirmed pickup slots saved with your Google account.'
                  : 'Sign in with Google to save bookings across visits. Guest bookings appear here for this session.'}
              </p>

              {loadingBookings ? (
                <p className="mt-6 text-sm text-[#664D3E]">Loading your reservations...</p>
              ) : allBookings.length === 0 ? (
                <div className="mt-6 py-8 px-4 rounded-lg bg-[#FAF6F0] border border-dashed border-[#D4C3AE] text-center">
                  <p className="text-sm font-medium text-[#2C1B12]">No pickup slots yet</p>
                  <p className="mt-1 text-xs text-[#664D3E]">
                    Pick a service and time slot to receive your instant confirmation code.
                  </p>
                </div>
              ) : (
                <ul className="mt-5 divide-y divide-[#E4D7C8]" data-testid="reservations-list">
                  {allBookings.map((booking) => (
                    <li key={booking.id} className="py-4 first:pt-2 last:pb-0">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-xs font-semibold tabular-nums text-[#8C5913]">
                            {booking.confirmationCode}{' '}
                            <span aria-hidden="true">·</span>{' '}
                            <span
                              className={
                                booking.status === 'cancelled'
                                  ? 'text-[#9A2C2C]'
                                  : 'text-[#1D7A46]'
                              }
                            >
                              {booking.status === 'cancelled' ? 'Cancelled' : 'Confirmed'}
                            </span>
                          </p>
                          <p className="mt-1 text-sm font-semibold text-[#2C1B12]">
                            {booking.serviceTitle}
                          </p>
                          <p className="mt-0.5 text-xs text-[#664D3E] tabular-nums">
                            {booking.pickupDate} · {booking.timeSlot}
                          </p>
                          {booking.notes && (
                            <p className="mt-1 text-xs text-[#664D3E] line-clamp-2">
                              {booking.notes}
                            </p>
                          )}
                        </div>

                        {booking.status === 'confirmed' && (
                          <button
                            type="button"
                            disabled={cancellingId === booking.id}
                            aria-label={`Cancel reservation ${booking.confirmationCode}`}
                            onClick={() => handleCancelBooking(booking)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[#E4D7C8] text-xs font-medium text-[#9A2C2C] hover:bg-[#FAF6F0] transition-colors shrink-0 cursor-pointer disabled:opacity-50"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            {cancellingId === booking.id ? '...' : 'Cancel'}
                          </button>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="px-1 text-xs text-[#664D3E] leading-relaxed space-y-1.5">
              <p className="font-semibold text-[#2C1B12]">Pickup & Ordering Note</p>
              <p>
                We offer takeaway counter pickup and contact-based ordering. No online checkout or payment is processed on this site.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
