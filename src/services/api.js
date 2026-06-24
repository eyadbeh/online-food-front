import axiosInstance from './axios'

export const authApi = {
  register: (data) => axiosInstance.post('/auth/register', data),
  login: (data) => axiosInstance.post('/auth/login', data),
  googleLogin: (idToken) => axiosInstance.post('/auth/google', { idToken }),
  githubLogin: (code) => axiosInstance.post('/auth/github', { code }),
  logout: (refreshToken) => axiosInstance.post('/auth/logout', { refreshToken }),
  refreshToken: (refreshToken) => axiosInstance.post('/auth/refresh-token', { refreshToken }),
  getMe: () => axiosInstance.get('/auth/me'),
  verifyEmail: (token) => axiosInstance.post('/auth/verify-email', { token }),
  forgotPassword: (email) => axiosInstance.post('/auth/forgot-password', { email }),
  resetPassword: ({ token, password }) => axiosInstance.post('/auth/reset-password', { token, password }),
  updateRole: (userId, role) => axiosInstance.put(`/auth/${userId}/role`, { role }),
}

export const categoriesApi = {
  getAll: () => axiosInstance.get('/categories'),
  getById: (id) => axiosInstance.get(`/categories/${id}`),
  create: (data) => axiosInstance.post('/categories', data),
  update: (id, data) => axiosInstance.put(`/categories/${id}`, data),
  delete: (id) => axiosInstance.delete(`/categories/${id}`),
}

export const productsApi = {
  list: (params) => axiosInstance.get('/products', { params }),
  getById: (id) => axiosInstance.get(`/products/${id}`),
  create: (data) => axiosInstance.post('/products', data),
  update: (id, data) => axiosInstance.put(`/products/${id}`, data),
  delete: (id) => axiosInstance.delete(`/products/${id}`),
  toggleAvailability: (id) => axiosInstance.put(`/products/${id}/availability`),
}

export const cartApi = {
  get: () => axiosInstance.get('/cart'),
  addItem: (data) => axiosInstance.post('/cart', data),
  updateItem: (productId, data) => axiosInstance.put(`/cart/${productId}`, data),
  removeItem: (productId) => axiosInstance.delete(`/cart/${productId}`),
  clear: () => axiosInstance.delete('/cart'),
  merge: (guestId) => axiosInstance.post('/cart/merge', { guestId }),
}

export const ordersApi = {
  create: (data) => axiosInstance.post('/orders', data),
  getMyOrders: (params) => axiosInstance.get('/orders/my-orders', { params }),
  getById: (id) => axiosInstance.get(`/orders/${id}`),
  cancel: (id) => axiosInstance.put(`/orders/${id}/cancel`),
  getAllOrders: (params) => axiosInstance.get('/orders', { params }),
  updateStatus: (id, data) => axiosInstance.put(`/orders/${id}/status`, data),
}

export const addressesApi = {
  getAll: () => axiosInstance.get('/addresses'),
  getById: (id) => axiosInstance.get(`/addresses/${id}`),
  create: (data) => axiosInstance.post('/addresses', data),
  update: (id, data) => axiosInstance.put(`/addresses/${id}`, data),
  delete: (id) => axiosInstance.delete(`/addresses/${id}`),
}

export const reviewsApi = {
  list: (params) => axiosInstance.get('/reviews', { params }),
  getById: (id) => axiosInstance.get(`/reviews/${id}`),
  create: (data) => axiosInstance.post('/reviews', data),
  update: (id, data) => axiosInstance.put(`/reviews/${id}`, data),
  delete: (id) => axiosInstance.delete(`/reviews/${id}`),
}

export const wishlistApi = {
  get: () => axiosInstance.get('/wishlist'),
  addProduct: (productId) => axiosInstance.post('/wishlist', { productId }),
  removeProduct: (productId) => axiosInstance.delete(`/wishlist/${productId}`),
}

export const notificationsApi = {
  getAll: () => axiosInstance.get('/notifications'),
  markRead: (id) => axiosInstance.put(`/notifications/${id}/read`),
  markAllRead: () => axiosInstance.put('/notifications/read-all'),
}

export const couponsApi = {
  list: (params) => axiosInstance.get('/coupons', { params }),
  getById: (id) => axiosInstance.get(`/coupons/${id}`),
  create: (data) => axiosInstance.post('/coupons', data),
  update: (id, data) => axiosInstance.put(`/coupons/${id}`, data),
  delete: (id) => axiosInstance.delete(`/coupons/${id}`),
}

export const zonesApi = {
  list: (params) => axiosInstance.get('/delivery-zones', { params }),
  getById: (id) => axiosInstance.get(`/delivery-zones/${id}`),
  create: (data) => axiosInstance.post('/delivery-zones', data),
  update: (id, data) => axiosInstance.put(`/delivery-zones/${id}`, data),
  delete: (id) => axiosInstance.delete(`/delivery-zones/${id}`),
}

export const settingsApi = {
  get: () => axiosInstance.get('/settings'),
  update: (data) => axiosInstance.put('/settings', data),
}

export const dashboardApi = {
  getSummary: () => axiosInstance.get('/dashboard/summary'),
  getRevenuePerDay: (params) => axiosInstance.get('/dashboard/revenue-per-day', { params }),
  getTopProducts: (params) => axiosInstance.get('/dashboard/top-products', { params }),
}

export const aiApi = {
  chat: (message) => axiosInstance.post('/ai/chat', { message }),
}

export const faqsApi = {
  list: (params) => axiosInstance.get('/faqs', { params }),
  getById: (id) => axiosInstance.get(`/faqs/${id}`),
  create: (data) => axiosInstance.post('/faqs', data),
  update: (id, data) => axiosInstance.put(`/faqs/${id}`, data),
  delete: (id) => axiosInstance.delete(`/faqs/${id}`),
}

export const auditApi = {
  list: (params) => axiosInstance.get('/audit-logs', { params }),
}

export const uploadApi = {
  uploadImage: (formData) => axiosInstance.post('/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
}

const api = {
  auth: authApi,
  categories: categoriesApi,
  products: productsApi,
  cart: cartApi,
  orders: ordersApi,
  addresses: addressesApi,
  reviews: reviewsApi,
  wishlist: wishlistApi,
  notifications: notificationsApi,
  coupons: couponsApi,
  zones: zonesApi,
  settings: settingsApi,
  dashboard: dashboardApi,
  ai: aiApi,
  faqs: faqsApi,
  audit: auditApi,
  upload: uploadApi,
}

export default api
