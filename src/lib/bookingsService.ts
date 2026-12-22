import {
  collection,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Timestamp,
} from 'firebase/firestore';
import {
  OperationType,
  auth,
  db,
  handleFirestoreError,
} from './firebase';
import {
  BookingDraft,
  BookingRecord,
  generateConfirmationCode,
  sanitizeBookingDraft,
} from '../utils/bookingLogic';
import type { BookingServiceId } from '../data/bakeryData';

const BOOKINGS_COLLECTION = 'bookings';

function formatTimestampLabel(value: Timestamp | undefined): string {
  if (!value || typeof value.toDate !== 'function') {
    return 'Just now';
  }
  const d = value.toDate();
  return d.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function makeBookingDocId(): string {
  const rand = Math.random().toString(36).slice(2, 10);
  return `bk_${Date.now()}_${rand}`;
}

export async function createCloudBooking(draft: BookingDraft): Promise<BookingRecord> {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    throw new Error('Please sign in with Google to save your booking.');
  }

  const sanitized = sanitizeBookingDraft(draft);
  const bookingId = makeBookingDocId();
  const confirmationCode = generateConfirmationCode();
  const path = `${BOOKINGS_COLLECTION}/${bookingId}`;

  try {
    await setDoc(doc(db, BOOKINGS_COLLECTION, bookingId), {
      userId: uid,
      confirmationCode,
      serviceId: sanitized.serviceId,
      serviceTitle: sanitized.serviceTitle,
      pickupDate: sanitized.pickupDate,
      timeSlot: sanitized.timeSlot,
      customerName: sanitized.customerName,
      phone: sanitized.phone,
      notes: sanitized.notes,
      status: 'confirmed',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }

  return {
    ...sanitized,
    id: bookingId,
    userId: uid,
    confirmationCode,
    status: 'confirmed',
    createdAtLabel: 'Just now',
    savedToCloud: true,
  };
}

export async function listUserBookings(uid: string): Promise<BookingRecord[]> {
  try {
    const q = query(
      collection(db, BOOKINGS_COLLECTION),
      where('userId', '==', uid),
      limit(30),
    );
    const snapshot = await getDocs(q);
    const items: BookingRecord[] = snapshot.docs.map((docSnap) => {
      const data = docSnap.data();
      return {
        id: docSnap.id,
        userId: String(data.userId || uid),
        confirmationCode: String(data.confirmationCode || ''),
        serviceId: (data.serviceId || 'takeaway-pickup') as BookingServiceId,
        serviceTitle: String(data.serviceTitle || ''),
        pickupDate: String(data.pickupDate || ''),
        timeSlot: String(data.timeSlot || ''),
        customerName: String(data.customerName || ''),
        phone: String(data.phone || ''),
        notes: String(data.notes || ''),
        status: data.status === 'cancelled' ? 'cancelled' : 'confirmed',
        createdAtLabel: formatTimestampLabel(data.createdAt as Timestamp | undefined),
        savedToCloud: true,
      };
    });

    items.sort((a, b) => {
      const dateCmp = b.pickupDate.localeCompare(a.pickupDate);
      if (dateCmp !== 0) return dateCmp;
      return b.timeSlot.localeCompare(a.timeSlot);
    });
    return items;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, BOOKINGS_COLLECTION);
  }
}

export async function cancelCloudBooking(bookingId: string): Promise<void> {
  const path = `${BOOKINGS_COLLECTION}/${bookingId}`;
  try {
    await updateDoc(doc(db, BOOKINGS_COLLECTION, bookingId), {
      status: 'cancelled',
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}
