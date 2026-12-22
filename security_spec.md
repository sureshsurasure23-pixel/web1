# Security Specification — Bengaluru Local Bakery

## 1. Data Invariants
1. **Default Deny**: Any unmatched Firestore path denies both `read` and `write`.
2. **Owner-Only Profiles (`/users/{userId}`)**:
   - `userId` must satisfy `isValidId(userId)` (`^[a-zA-Z0-9_\-]+$`, max 128 chars).
   - Only the authenticated, email-verified owner (`request.auth.uid == userId`) can `get`, `create`, `update`, or `delete` their profile.
   - `list` is explicitly denied (`allow list: if false`) to prevent user enumeration.
   - `uid` and `createdAt` are immutable after creation.
   - `createdAt == request.time` on create; `updatedAt == request.time` on create and update.
3. **Owner-Only Pickup Bookings (`/bookings/{bookingId}`)**:
   - `bookingId` must satisfy `isValidId(bookingId)` for single-document operations (`get`, `create`, `update`, `delete`).
   - Bookings contain customer contact PII (`customerName`, `phone`, `notes`); therefore `get` and `list` are strictly restricted to `isSignedIn() && resource.data.userId == request.auth.uid`.
   - `create` requires `isSignedIn() && isEmailVerified() && isValidBooking(incoming()) && incoming().userId == request.auth.uid && incoming().status == 'confirmed' && incoming().createdAt == request.time && incoming().updatedAt == request.time`.
   - `update` wraps the entire block in `isValidBooking(incoming())`, locks terminal state (`existing().status != 'cancelled'`), preserves immutable fields (`userId`, `confirmationCode`, `createdAt`), and restricts the cancel action with `incoming().diff(existing()).affectedKeys().hasOnly(['status', 'updatedAt'])`.
   - No shadow/ghost fields allowed on create (`keys().hasOnly(...)`) or update (`affectedKeys().hasOnly(...)`).
   - No client-provided timestamps allowed (`request.time` enforced).

## 2. Dirty Dozen Attack Payloads (All Must Return PERMISSION_DENIED)
1. **Identity Spoofing on Create**: User A submits a booking with `userId: "userB_uid"`.
2. **Unverified Email Write**: Authenticated user with `email_verified: false` tries to create a booking.
3. **Shadow Field Injection on Create**: Booking payload includes `isVerified: true` or `role: "admin"`.
4. **Shadow Field Injection on Update**: Owner cancels a booking while also sending `discount: 50`.
5. **Cross-User PII Read (`get`)**: User A requests `/bookings/{userB_bookingId}`.
6. **Blanket Collection Scrape (`list`)**: User A executes unfiltered `getDocs(collection(db, 'bookings'))`.
7. **User Enumeration (`list`)**: Any user executes `getDocs(collection(db, 'users'))`.
8. **Terminal State Bypass**: Owner tries to change a `cancelled` booking back to `confirmed`.
9. **Immutable Field Mutation**: Owner tries to alter `confirmationCode` or `userId` during an update.
10. **ID Poisoning**: Client writes to `/bookings/${"a".repeat(200)}` or `/bookings/bad$id`.
11. **Value Poisoning (Oversized String)**: Booking submitted with `notes` of 1,000 characters (max 400).
12. **Client Timestamp Spoofing**: Booking submitted with `createdAt: "2020-01-01T00:00:00Z"` instead of server `request.time`.
