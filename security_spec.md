# Security Specification — Portfolio Customer Inquiries

## 1. Data Invariants
- Every document in `/inquiries/{inquiryId}` must conform strictly to the `Inquiry` schema (`name`, `contact`, `projectType`, `message`, `status`, `createdAt`) with no extra shadow fields.
- On creation (`create`), `status` must always be `'new'` and `createdAt` must equal `request.time`.
- Customer inquiries contain PII (`name`, `contact`, `message`). Only a verified admin (`email_verified == true` and authorized admin email) may `get`, `list`, `update`, or `delete` inquiries.
- On `update`, only `status` (`'new' | 'contacted' | 'archived'`) can change; `name`, `contact`, `projectType`, `message`, and `createdAt` remain immutable.
- Document IDs must match `^[a-zA-Z0-9_\-]+$` and be at most 128 characters.

## 2. Adversarial Payloads ("Dirty Dozen")
1. **Shadow Field Injection**: `{ name: "Asha", contact: "9876543210", projectType: "Business website", message: "Need site", status: "new", createdAt: serverTimestamp, isAdmin: true }` -> `PERMISSION_DENIED` (blocked by `hasOnly`).
2. **Pre-Spoofed Status on Create**: `{ ..., status: "contacted" }` -> `PERMISSION_DENIED` (status must be `'new'` on create).
3. **Client Timestamp Spoofing**: `{ ..., createdAt: "2020-01-01T00:00:00Z" }` -> `PERMISSION_DENIED` (`createdAt == request.time`).
4. **Oversized Name DoS**: `name` > 100 chars -> `PERMISSION_DENIED`.
5. **Oversized Contact DoS**: `contact` > 120 chars -> `PERMISSION_DENIED`.
6. **Oversized Message DoS**: `message` > 1000 chars -> `PERMISSION_DENIED`.
7. **Empty / Undersized Fields**: `name: "A"` or `message: "hi"` -> `PERMISSION_DENIED`.
8. **Invalid Enum Value**: `projectType: "Hacked"` -> `PERMISSION_DENIED`.
9. **Path Variable Poisoning**: `/inquiries/bad$id!@#` -> `PERMISSION_DENIED` (`isValidId`).
10. **Unauthenticated PII Read/List**: Anonymous or non-admin signed-in user calling `getDoc` or `getDocs` on `/inquiries` -> `PERMISSION_DENIED`.
11. **Unverified Admin Email Spoof**: Signed-in user with admin email where `email_verified == false` -> `PERMISSION_DENIED`.
12. **Immutable Field Mutation on Update**: Admin updating `message` or `createdAt` along with `status` -> `PERMISSION_DENIED` (`affectedKeys().hasOnly(['status'])`).
