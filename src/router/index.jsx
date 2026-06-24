import { createBrowserRouter } from 'react-router-dom'
import CustomerLayout from '../layouts/CustomerLayout'
import AuthLayout from '../layouts/AuthLayout'
import AdminLayout from '../layouts/AdminLayout'
import ProtectedRoute from '../components/common/ProtectedRoute'
import HomePage from '../pages/customer/HomePage'
import MenuPage from '../pages/customer/MenuPage'
import ProductDetailPage from '../pages/customer/ProductDetailPage'
import CartPage from '../pages/customer/CartPage'
import CheckoutPage from '../pages/customer/CheckoutPage'
import OrdersPage from '../pages/customer/OrdersPage'
import OrderTrackingPage from '../pages/customer/OrderTrackingPage'
import AddressesPage from '../pages/customer/AddressesPage'
import WishlistPage from '../pages/customer/WishlistPage'
import ProfilePage from '../pages/customer/ProfilePage'
import NotificationsPage from '../pages/customer/NotificationsPage'
import LoginPage from '../pages/auth/LoginPage'
import RegisterPage from '../pages/auth/RegisterPage'
import ForgotPasswordPage from '../pages/auth/ForgotPasswordPage'
import ResetPasswordPage from '../pages/auth/ResetPasswordPage'
import VerifyEmailPage from '../pages/auth/VerifyEmailPage'
import GitHubCallbackPage from '../pages/auth/GitHubCallbackPage'
import DashboardPage from '../pages/admin/DashboardPage'
import UsersPage from '../pages/admin/UsersPage'
import AdminProductsPage from '../pages/admin/AdminProductsPage'
import AdminCategoriesPage from '../pages/admin/AdminCategoriesPage'
import AdminOrdersPage from '../pages/admin/AdminOrdersPage'
import AdminCouponsPage from '../pages/admin/AdminCouponsPage'
import AdminDeliveryZonesPage from '../pages/admin/AdminDeliveryZonesPage'
import AdminFAQsPage from '../pages/admin/AdminFAQsPage'
import AdminSettingsPage from '../pages/admin/AdminSettingsPage'
import AdminAuditLogsPage from '../pages/admin/AdminAuditLogsPage'
import AdminKnowledgeBasePage from '../pages/admin/AdminKnowledgeBasePage'
import AdminAdminsPage from '../pages/admin/AdminAdminsPage'
import NotFoundPage from '../pages/NotFoundPage'

const router = createBrowserRouter([
  {
    path: '/',
    element: <CustomerLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'menu', element: <MenuPage /> },
      { path: 'products/:id', element: <ProductDetailPage /> },
      { path: 'cart', element: <CartPage /> },
      { path: 'checkout', element: <ProtectedRoute><CheckoutPage /></ProtectedRoute> },
      { path: 'account/orders', element: <ProtectedRoute><OrdersPage /></ProtectedRoute> },
      { path: 'account/orders/:orderId/tracking', element: <ProtectedRoute><OrderTrackingPage /></ProtectedRoute> },
      { path: 'account/addresses', element: <ProtectedRoute><AddressesPage /></ProtectedRoute> },
      { path: 'account/wishlist', element: <ProtectedRoute><WishlistPage /></ProtectedRoute> },
      { path: 'account/profile', element: <ProtectedRoute><ProfilePage /></ProtectedRoute> },
      { path: 'notifications', element: <ProtectedRoute><NotificationsPage /></ProtectedRoute> },
    ],
  },
  {
    path: '/',
    element: <AuthLayout />,
    children: [
      { path: 'login', element: <LoginPage /> },
      { path: 'register', element: <RegisterPage /> },
      { path: 'forgot-password', element: <ForgotPasswordPage /> },
      { path: 'reset-password/:token', element: <ResetPasswordPage /> },
      { path: 'verify-email/:token', element: <VerifyEmailPage /> },
      { path: 'auth/github/callback', element: <GitHubCallbackPage /> },
    ],
  },
  {
    path: '/admin',
    element: <ProtectedRoute requiredRole="admin"><AdminLayout /></ProtectedRoute>,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'users', element: <UsersPage /> },
      { path: 'products', element: <AdminProductsPage /> },
      { path: 'categories', element: <AdminCategoriesPage /> },
      { path: 'orders', element: <AdminOrdersPage /> },
      { path: 'coupons', element: <AdminCouponsPage /> },
      { path: 'delivery-zones', element: <AdminDeliveryZonesPage /> },
      { path: 'faqs', element: <AdminFAQsPage /> },
      { path: 'settings', element: <AdminSettingsPage /> },
      { path: 'audit-logs', element: <AdminAuditLogsPage /> },
      { path: 'knowledge-base', element: <AdminKnowledgeBasePage /> },
      { path: 'admins', element: <AdminAdminsPage /> },
    ],
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
])

export default router
