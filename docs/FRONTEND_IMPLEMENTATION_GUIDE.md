# FRONTEND_IMPLEMENTATION_GUIDE.md

# 🚀 AI-Powered Food Ordering Platform Frontend Specification

Version: 1.0

Frontend Type: Customer App + Admin Dashboard

Framework: React + Vite

State Management: Redux Toolkit

Routing: React Router v7

UI Library: Material UI (MUI)

Realtime: Socket.IO Client

Forms: React Hook Form

Validation: Yup

HTTP Client: Axios

Internationalization: i18next

Charts: Recharts

Notifications: React Toastify

Language Support:

- English
- Arabic

Theme:

- Clean
- Modern
- Minimal
- Fast
- Mobile First

IMPORTANT:

This frontend must be fully connected to backend APIs.

Do not use mock data.

Do not hardcode data.

All data must come from backend endpoints.

Every page must handle:

- loading states
- empty states
- error states
- success states

---

# PRIMARY OBJECTIVE

Build a professional MVP food ordering platform that demonstrates:

- Full Stack Skills
- Authentication
- Admin Dashboard
- API Integration
- AI Integration
- Realtime Updates
- Clean UI

This is a prototype but should be production-ready in architecture.

---

# FRONTEND ARCHITECTURE

Use Feature-Based Architecture.

src/

app/
router/
layouts/
pages/
features/
components/
hooks/
services/
store/
locales/
utils/
constants/
theme/
assets/

---

# PROJECT STRUCTURE

src/

app/
router/

layouts/

CustomerLayout.jsx
AdminLayout.jsx
AuthLayout.jsx

pages/

auth/
customer/
admin/

features/

auth/
products/
categories/
cart/
orders/
payments/
wishlist/
reviews/
notifications/
chatbot/
users/
analytics/
settings/
delivery-zones/
coupons/

components/

common/
forms/
tables/
cards/
modals/
charts/

services/

api.js
axios.js

store/

index.js

locales/

en/
ar/

theme/

theme.js

---

# DESIGN REQUIREMENTS

Style Guidelines:

- Simple
- Clean
- Fast
- Professional

Avoid:

- Complex animations
- Heavy effects
- Fancy transitions
- Over-engineered UI

Use:

- Material UI components
- Consistent spacing
- Cards
- Tables
- Dialogs
- Chips
- Badges

Colors:

Primary:
#1976d2

Secondary:
#424242

Success:
#2e7d32

Warning:
#ed6c02

Error:
#d32f2f

Border Radius:
8px

Spacing:
8px grid system

---

# RESPONSIVE DESIGN

Must support:

Desktop
Tablet
Mobile

Breakpoints:

xs
sm
md
lg
xl

Every page must be responsive.

---

# ROUTING STRUCTURE

Public Routes

/
/menu
/products/:id
/login
/register
/forgot-password
/reset-password
/verify-email

Protected Customer Routes

/account
/account/orders
/account/addresses
/account/wishlist
/account/profile
/cart
/checkout

Protected Admin Routes

/admin
/admin/users
/admin/products
/admin/categories
/admin/orders
/admin/coupons
/admin/delivery-zones
/admin/faqs
/admin/settings
/admin/analytics
/admin/audit-logs

---

# AUTHENTICATION MODULE

Pages:

Login
Register
Forgot Password
Reset Password
Verify Email

Authentication Methods:

Email + Password
Google OAuth
GitHub OAuth

Backend Integration:

POST /api/auth/register

POST /api/auth/login

POST /api/auth/logout

POST /api/auth/refresh-token

POST /api/auth/forgot-password

POST /api/auth/reset-password

POST /api/auth/verify-email

GET /api/auth/google

GET /api/auth/github

Requirements:

Store access token securely.

Implement refresh token flow.

Persist login state.

Implement route guards.

Implement role-based redirects.

---

# INTERNATIONALIZATION

Libraries:

i18next
react-i18next

Languages:

English
Arabic

Requirements:

Language switcher in navbar.

Persist selected language.

Support RTL for Arabic.

Support LTR for English.

Translate:

Menus
Buttons
Forms
Validation Messages
Notifications

Everything visible to users.

---

# CUSTOMER APPLICATION

---

# HOME PAGE

Sections:

Hero Banner

Categories

Featured Products

Popular Products

Why Choose Us

AI Assistant CTA

Footer

Backend Endpoints:

GET /api/categories

GET /api/products?featured=true

---

# MENU PAGE

Features:

Search

Category Filter

Sorting

Pagination

Product Cards

Backend:

GET /api/products

GET /api/categories

---

# PRODUCT DETAILS PAGE

Display:

Image

Gallery

Name

Description

Price

Rating

Reviews

Add To Cart

Add To Wishlist

Backend:

GET /api/products/:id

GET /api/reviews/product/:id

POST /api/cart

POST /api/wishlist

---

# CART PAGE

Display:

Items

Quantity Controls

Remove Item

Subtotal

Delivery Fee

Total

Backend:

GET /api/cart

PUT /api/cart

DELETE /api/cart

---

# CHECKOUT PAGE

Steps:

Select Address

Select Payment Method

Apply Coupon

Review Order

Place Order

Backend:

GET /api/addresses

POST /api/orders

POST /api/payments/create

POST /api/coupons/validate

---

# ORDERS PAGE

Display:

Order History

Order Details

Status Timeline

Backend:

GET /api/orders

GET /api/orders/:id

Realtime:

Socket.IO

order_status_updated

---

# ADDRESSES PAGE

CRUD Operations

Backend:

GET /api/addresses

POST /api/addresses

PUT /api/addresses/:id

DELETE /api/addresses/:id

---

# WISHLIST PAGE

Display favorite products.

Backend:

GET /api/wishlist

POST /api/wishlist

DELETE /api/wishlist

---

# PROFILE PAGE

Display:

User Data

Change Password

Update Profile

Backend:

GET /api/users/me

PUT /api/users/me

---

# AI CHATBOT

Floating Chat Widget.

Features:

Ask About Products

Recommendations

FAQs

Restaurant Information

Backend:

POST /api/chatbot/message

GET /api/chatbot/conversations

Requirements:

Persist conversations.

Show chat history.

---

# NOTIFICATIONS PAGE

Display:

Unread

Read

Mark As Read

Realtime Updates

Backend:

GET /api/notifications

PUT /api/notifications/:id/read

Socket Event:

notification_received

---

# ADMIN DASHBOARD

---

# DASHBOARD PAGE

Cards:

Total Revenue

Total Orders

Total Users

Total Products

Charts:

Revenue Per Day

Orders Per Day

Top Products

Backend:

GET /api/admin/analytics/dashboard

---

# USER MANAGEMENT

Features:

Search

Pagination

Activate User

Deactivate User

Change Role

Backend:

GET /api/admin/users

PUT /api/admin/users/:id/status

PUT /api/admin/users/:id/role

---

# PRODUCT MANAGEMENT

Features:

Create Product

Edit Product

Delete Product

Upload Images

Featured Products

Availability Toggle

Backend:

GET /api/products

POST /api/products

PUT /api/products/:id

DELETE /api/products/:id

---

# CATEGORY MANAGEMENT

CRUD Operations

Backend:

GET /api/categories

POST /api/categories

PUT /api/categories/:id

DELETE /api/categories/:id

---

# ORDER MANAGEMENT

Features:

Search

Filters

Status Updates

View Details

Backend:

GET /api/admin/orders

PUT /api/admin/orders/:id/status

Realtime Updates

---

# DELIVERY ZONES MANAGEMENT

CRUD Operations

Set Default Fallback Zone

Backend:

GET /api/delivery-zones

POST /api/delivery-zones

PUT /api/delivery-zones/:id

DELETE /api/delivery-zones/:id

---

# COUPON MANAGEMENT

CRUD Operations

Backend:

GET /api/coupons

POST /api/coupons

PUT /api/coupons/:id

DELETE /api/coupons/:id

---

# FAQ MANAGEMENT

CRUD Operations

Backend:

GET /api/faqs

POST /api/faqs

PUT /api/faqs/:id

DELETE /api/faqs/:id

---

# SETTINGS MANAGEMENT

Sections:

Restaurant Info

Working Hours

Social Links

AI Settings

Backend:

GET /api/settings

PUT /api/settings

---

# AUDIT LOGS

Display:

Action

Admin

Date

Entity

Filters

Backend:

GET /api/admin/audit-logs

---

# REDUX TOOLKIT ARCHITECTURE

Create slices for:

authSlice

productsSlice

categoriesSlice

cartSlice

ordersSlice

wishlistSlice

notificationsSlice

chatbotSlice

usersSlice

analyticsSlice

settingsSlice

couponsSlice

deliveryZonesSlice

reviewsSlice

---

# API LAYER

Create centralized API layer.

services/

axios.js

Configure:

Base URL

Authorization Header

Refresh Token Logic

Global Error Handling

Request Interceptors

Response Interceptors

---

# SOCKET.IO INTEGRATION

Create:

Socket Provider

Socket Context

Events:

order_status_updated

notification_received

new_order

system_alert

Reconnect automatically.

---

# ERROR HANDLING

Handle:

401

403

404

422

500

Display user-friendly messages.

Never show raw server errors.

---

# LOADING STATES

Every page must have:

Loading Spinner

Skeleton Loader

Empty State

Error State

---

# FILE UPLOADS

Use:

Material UI Upload Component

Backend:

Cloudinary Upload API

Display upload progress.

Preview image before upload.

---

# ACCESS CONTROL

Customer Routes:

Authenticated users only.

Admin Routes:

Admin role only.

Unauthorized users must be redirected.

---

# PERFORMANCE

Implement:

Lazy Loading

Code Splitting

Memoization

Pagination

Debounced Search

Optimized Images

---

# TESTING CHECKLIST

Verify:

Authentication works.

Cart works.

Checkout works.

Payments work.

Orders work.

Reviews work.

Wishlist works.

Notifications work.

AI Chat works.

Admin Dashboard works.

All API integrations work.

All routes work.

All forms work.

All validations work.

All language translations work.

RTL works.

Mobile responsiveness works.

---

# BACKEND CONNECTION REQUIREMENT

CRITICAL:

Before completing implementation:

Review all backend routes.

Verify every backend endpoint has a corresponding frontend service.

Verify every frontend page is connected to the correct backend endpoint.

Verify request payloads match backend validation schemas.

Verify response mappings match backend response structures.

Verify authentication headers are attached automatically.

Verify refresh token flow works correctly.

Verify no page uses mock data.

Verify no hardcoded data exists.

Verify all modules are fully integrated with backend APIs.

---

# FINAL AI SELF-REVIEW INSTRUCTION

After implementation is complete:

Perform a full frontend audit.

Review:

- Routing
- Redux
- API Services
- Authentication
- Socket.IO
- Forms
- Pages
- Components
- Translations
- Responsiveness
- Backend Integrations

Detect and fix:

- Missing imports
- Missing exports
- Broken routes
- Dead code
- Unused components
- Wrong API endpoints
- Incorrect payloads
- State management issues
- RTL issues
- Responsive issues
- Authentication bugs

Verify the entire frontend works as one integrated application connected to the backend.

Do not assume anything is correct.

Verify every route, API call, state update, and UI interaction explicitly.

Only finish when the frontend is fully connected, production-ready, responsive, and consistent with the backend architecture.
