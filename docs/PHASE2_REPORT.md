# Phase 2 Report: Backend — Fix Response Structures & Model Fields

## Objective
Align backend response structures and model field names with the API contract docs.

## Changes Made

### 1. Auth Register Response
**File:** `controllers/auth.controller.js`
- Changed register to NOT return `accessToken`/`refreshToken`
- Now returns `{ userId }` with message "Account created successfully. Please verify your email."
- Auth service still generates tokens internally (for email verification flow), they're just not returned

### 2. confirmPassword Validation
**File:** `validations/auth.validation.js`
- Added `confirmPassword` field to register schema (required, must match `password`)
- Added `confirmPassword` to resetPassword schema (required, must match `password`)

### 3. Notification Model: `read` → `isRead`
**Files modified:** `models/Notification.js`, `services/notification.service.js`, `validations/notification.validation.js`
- Renamed field from `read` to `isRead` across all references
- Updated all queries, filters, and validation schemas

### 4. Address Model: New Fields
**Files modified:** `models/Address.js`, `validations/address.validation.js`
- Added `label` (String, trim) — e.g., "Home", "Work"
- Added `recipientName` (String, trim)
- Added `city` (String, required, trim)
- Added `area` (String, trim)
- Kept existing fields: title, phone, street, building, floor, apartment, notes, zone, isDefault

### 5. Order Status: `placed` → `pending`
**Files modified:** `models/Order.js`, `services/order.service.js`, `constants/index.js`, `validations/order.validation.js`, `services/analytics.service.js`
- Changed enum value from `'placed'` to `'pending'`
- Changed default from `'placed'` to `'pending'`
- Updated all references (VALID_TRANSITIONS, statusHistory creation, order creation)

### 6. Setting Model: New Fields
**Files modified:** `models/Setting.js`, `validations/setting.validation.js`
- Added `restaurantDescription` (i18n {en, ar})
- Added `phone` (kept supportPhone as alias)
- Added `email` (kept supportEmail as alias)
- Added `address`
- Added `facebook`, `instagram`, `twitter`, `linkedin` social fields
- Added `defaultDeliveryFee` (kept deliveryFee as alias)

## Verification
- All model fields verified against API contract docs
- All references to renamed fields updated
- Backward compatibility maintained via field aliases where needed
