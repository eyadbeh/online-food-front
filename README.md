# Food Express — Frontend

Full-featured food ordering platform frontend built with React 19, Vite 8, MUI 9, and Redux Toolkit. Connects to the Food Express backend (Express/MongoDB) for all data — no mock data.

## Tech Stack

| Layer | Technology |
|-------|------------|
| **Framework** | React 19, Vite 8 |
| **UI** | MUI 9 (Material-UI), Emotion |
| **State** | Redux Toolkit 2, React-Redux 9 |
| **Routing** | React Router 7 (createBrowserRouter) |
| **Forms** | React Hook Form 7, Yup |
| **HTTP** | Axios 1 (interceptors, token refresh) |
| **i18n** | i18next 26, react-i18next 17, i18next-browser-languagedetector |
| **Real-time** | Socket.IO Client 4 |
| **Charts** | Recharts 3 |
| **Notifications** | React Toastify, Notistack |
| **Lint** | oxlint |

## Prerequisites

- Node.js >= 18
- Backend server running (see `../backend/`)

## Quick Start

```bash
# Install dependencies
npm install

# Start dev server (port 5173)
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/common/     # Reusable UI components
├── constants/             # Enums, roles, statuses, event names
├── contexts/              # React contexts (Socket.IO)
├── features/              # Feature-based modules (chatbot)
├── hooks/                 # Custom hooks
├── layouts/               # Page layout wrappers
├── locales/               # i18n translations (en/ar)
├── pages/
│   ├── admin/             # 12 admin pages
│   ├── auth/              # 6 auth pages
│   └── customer/          # 11 customer pages
├── router/                # Route definitions
├── services/              # Axios instance + API endpoint wrappers
├── store/                 # 17 Redux slices
└── theme/                 # MUI theme (light/dark, RTL)
```

## Architecture

### Routing — 30 routes across 4 groups

| Group | Layout | Routes | Auth |
|-------|--------|--------|------|
| Customer | `CustomerLayout` | Home, Menu, ProductDetail, Cart, Checkout, Orders, OrderTracking, Addresses, Wishlist, Profile, Notifications | Checkout+ protected |
| Auth | `AuthLayout` | Login, Register, ForgotPassword, ResetPassword, VerifyEmail, GitHubCallback | Public |
| Admin | `AdminLayout` | Dashboard, Users, Products, Categories, Orders, Coupons, DeliveryZones, FAQs, Settings, AuditLogs, KnowledgeBase, Admins | Admin only |
| Catch-all | — | 404 NotFoundPage | Public |

Protected routes use `ProtectedRoute` component — redirects to `/login` if unauthenticated, optionally checks `requiredRole`.

### State Management — 17 Redux Toolkit slices

| Slice | Purpose |
|-------|---------|
| `authSlice` | Login, register, OAuth (Google/GitHub), tokens, fetchMe, logout, forgot/reset password, verify email, role update |
| `productsSlice` | Product CRUD, list with pagination/filter, availability toggle |
| `categoriesSlice` | Category CRUD |
| `cartSlice` | Cart fetch, add, update quantity, remove, clear, merge anonymous cart |
| `ordersSlice` | Create order, customer order history, admin all-orders, cancel, status update |
| `wishlistSlice` | Wishlist fetch, add, remove |
| `notificationsSlice` | List, mark read, mark all read, delete, real-time add |
| `chatbotSlice` | AI chat messages |
| `usersSlice` | Admin user management (list, toggle status, update role) |
| `analyticsSlice` | Dashboard summary, revenue per day, top products |
| `settingsSlice` | Restaurant settings CRUD |
| `couponsSlice` | Coupon CRUD + validate |
| `deliveryZonesSlice` | Delivery zone CRUD |
| `reviewsSlice` | Product reviews CRUD |
| `faqsSlice` | FAQ CRUD |
| `auditLogSlice` | Audit log listing (read-only) |

All thunks return `response.data.data` (the inner payload, not the API wrapper). All catch blocks extract `.message` from error responses.

### API Layer

**Axios instance** (`services/axios.js`):
- Base URL: `VITE_API_URL || http://localhost:5000/api`
- Request interceptor: injects `Authorization: Bearer <accessToken>` + `x-device-id`
- Response interceptor: on 401, auto-refreshes token via `/auth/refresh-token`, retries original request. On failure, clears tokens → redirects to `/login`.

**API endpoints** (`services/api.js`): 60+ endpoints organized by resource (authApi, productsApi, cartApi, ordersApi, etc.).

### Internationalization (i18n)

- **354 keys per language** in `locales/{en,ar}/translation.json`
- Namespaces: nav, home, menu, product, cart, checkout, order, orders, status, auth, profile, address, addresses, wishlist, notifications, dashboard, users, settings, admin, common, footer, chatbot, knowledgeBase, admins, notFound, orderTracking
- Language detection: localStorage → browser navigator
- RTL support: `document.dir` toggles between `ltr`/`rtl`; MUI theme direction updates accordingly
- `LanguageSwitcher` component toggles language and reloads

### Theming

MUI theme defined in `theme/theme.js`:
- Light/dark modes
- Dynamic direction (`ltr`/`rtl`) based on language
- Primary: `#1976d2`, Secondary: `#424242`
- Border radius: 8px
- Button override: uppercase off, weight 600

### Real-time (Socket.IO)

- `SocketContext` + `SocketProvider` wrap the app
- Auto-connects when user is authenticated (JWT-based auth)
- Auto-joins `user:{userId}` and `admins` rooms
- Events listened: `order_status_updated`, `notification_received`, `new_order`, `order_cancelled`, `payment_completed`, `payment_failed`
- `AdminLayout` shows toast for new/cancelled orders
- `CustomerLayout` updates notification badge in real-time

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `VITE_API_URL` | `http://localhost:5000/api` | Backend API base URL |
| `VITE_SOCKET_URL` | `http://localhost:5000` | Socket.IO server URL |

No `.env` file is required for development — defaults point to `localhost:5000`.

## Components (shared)

| Component | Props | Description |
|-----------|-------|-------------|
| `ProtectedRoute` | `requiredRole?` | Auth/role guard wrapper |
| `Loading` | — | Centered spinner |
| `EmptyState` | `message` | Empty state with icon |
| `ErrorState` | `message`, `onRetry?` | Error display with retry |
| `DataTable` | `columns`, `rows` | Generic table |
| `ConfirmDialog` | `open`, `title`, `message`, `onConfirm`, `onCancel` | Confirmation modal |
| `StatusBadge` | `status` | Colored status chip |
| `LanguageSwitcher` | — | Language toggle button |
| `ChatBotWidget` | — | Floating AI chat drawer |

## Pages

### Customer (11)
- **HomePage** — Hero banner, categories, featured products, "Why Choose Us"
- **MenuPage** — Search, category filter, sort, paginated product grid
- **ProductDetailPage** — Full product view, reviews, add-to-cart, wishlist
- **CartPage** — Item management, quantity controls, price summary
- **CheckoutPage** — 5-step: address, payment method, coupon, validate, review/place
- **OrdersPage** — Order history with expand/cancel/track
- **OrderTrackingPage** — Status timeline stepper
- **AddressesPage** — CRUD delivery addresses with zone selection
- **WishlistPage** — Wishlist grid with add-to-cart/remove
- **ProfilePage** — View/edit profile, change password
- **NotificationsPage** — Notification list, mark read, pagination

### Auth (6)
- **LoginPage** — Email/password + Google OAuth (GIS) + GitHub OAuth
- **RegisterPage** — Registration form, success redirect to login
- **ForgotPasswordPage** — Request password reset
- **ResetPasswordPage** — Set new password with token
- **VerifyEmailPage** — Auto-verify email on mount
- **GitHubCallbackPage** — Handles GitHub OAuth code exchange

### Admin (12)
- **DashboardPage** — Revenue/orders/products/users cards, charts (Recharts)
- **UsersPage** — User table, role/status management
- **AdminProductsPage** — Product CRUD with image upload
- **AdminCategoriesPage** — Category CRUD (bilingual)
- **AdminOrdersPage** — Order management, status updates, socket toasts
- **AdminCouponsPage** — Coupon CRUD with validation
- **AdminDeliveryZonesPage** — Delivery zone CRUD (bilingual)
- **AdminFAQsPage** — FAQ CRUD (bilingual)
- **AdminSettingsPage** — Restaurant settings form
- **AdminAuditLogsPage** — Audit log viewer with filters
- **AdminKnowledgeBasePage** — Knowledge base CRUD
- **AdminAdminsPage** — Admin user CRUD (cannot delete self)

## Development Guidelines

1. **MUI 9 API**: Use `slotProps` instead of `InputProps`, move Box/Stack direct props to `sx` to avoid DOM prop warnings.
2. **API responses**: Backend wraps in `{ success, data, message }`. Thunks return `response.data.data` (inner payload), not `response.data`.
3. **Auth flow**: `registerUser` returns only `{userId}` — no tokens saved. OAuth (Google/GitHub) saves tokens from response.
4. **Error handling**: All thunk catch blocks use `error.response?.data?.message || error.message` to extract the message string.
5. **Socket events**: Listen in layouts, dispatch Redux actions to update store.
6. **i18n**: Always use `t()` for user-facing strings. Add keys to both `en/translation.json` and `ar/translation.json`.
7. **RTL**: Test all UI in both directions — MUI handles most layout flipping automatically.
