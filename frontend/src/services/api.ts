import axios from "axios";

const API_BASE_URL =
  (import.meta as any).env?.VITE_API_BASE_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (credentials: { email: string; password: string }) =>
    api.post("/auth/login", credentials).then((res) => res.data),

  register: (userData: { name: string; email: string; password: string }) =>
    api.post("/auth/register", userData).then((res) => res.data),

  getProfile: () => api.get("/auth/profile").then((res) => res.data),

  forgotPassword: (email: string) =>
    api.post("/auth/forgot-password", { email }).then((res) => res.data),

  resetPassword: (data: { token: string; newPassword: string }) =>
    api.post("/auth/reset-password", data).then((res) => res.data),
};

// Product API
export const productAPI = {
  getProducts: (
    params: {
      page?: number;
      limit?: number;
      search?: string;
      category?: string;
    } = {}
  ) => api.get("/products", { params }).then((res) => res.data),

  getProductById: (id: string) =>
    api.get(`/products/${id}`).then((res) => res.data),

  createProduct: (productData: FormData) =>
    api
      .post("/products", productData, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then((res) => res.data),

  updateProduct: (id: string, productData: FormData) =>
    api
      .put(`/products/${id}`, productData, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then((res) => res.data),

  deleteProduct: (id: string) =>
    api.delete(`/products/${id}`).then((res) => res.data),
};

// Category API
export const categoryAPI = {
  getCategories: () => api.get("/categories").then((res) => res.data),

  getCategoryById: (id: string) =>
    api.get(`/categories/${id}`).then((res) => res.data),

  createCategory: (name: string) =>
    api.post("/categories", { name }).then((res) => res.data),

  updateCategory: (id: string, name: string) =>
    api.put(`/categories/${id}`, { name }).then((res) => res.data),

  deleteCategory: (id: string) =>
    api.delete(`/categories/${id}`).then((res) => res.data),
};

// Order API
export const orderAPI = {
  createOrder: (orderData: {
    items: Array<{ productId: string; quantity: number }>;
    paymentIntentId?: string;
  }) => api.post("/orders", orderData).then((res) => res.data),

  getUserOrders: (
    params: { page?: number; limit?: number; status?: string } = {}
  ) => api.get("/orders/my-orders", { params }).then((res) => res.data),

  getOrderById: (id: string) =>
    api.get(`/orders/${id}`).then((res) => res.data),

  getAllOrders: (
    params: {
      page?: number;
      limit?: number;
      status?: string;
      userId?: string;
    } = {}
  ) => api.get("/orders", { params }).then((res) => res.data),

  updateOrderStatus: (id: string, status: string) =>
    api.put(`/orders/${id}/status`, { status }).then((res) => res.data),
};

// Cart API
export const cartAPI = {
  addToCart: (productId: string, quantity: number) =>
    api.post("/cart/add", { productId, quantity }).then((res) => res.data),

  removeFromCart: (productId: string) =>
    api.delete(`/cart/remove/${productId}`).then((res) => res.data),

  updateCartItem: (productId: string, quantity: number) =>
    api.put(`/cart/update/${productId}`, { quantity }).then((res) => res.data),

  getCart: () => api.get("/cart").then((res) => res.data),
};

// Checkout API
export const checkoutAPI = {
  createPaymentIntent: (
    items: Array<{ productId: string; quantity: number }>
  ) =>
    api
      .post("/checkout/create-payment-intent", { items })
      .then((res) => res.data),

  confirmPayment: (paymentIntentId: string) =>
    api
      .post("/checkout/confirm-payment", { paymentIntentId })
      .then((res) => res.data),
};

export default api;
