import axios from "./axios";

const API_URL = "/admin";

// Dashboard
export const getDashboardStats = async () => {
  const response = await axios.get(`${API_URL}/dashboard`);
  return response.data;
};

// Products
export const getProductsAdmin = async (params) => {
  const response = await axios.get(`${API_URL}/products`, { params });
  return response.data;
};

export const createProduct = async (formData) => {
  const response = await axios.post(`${API_URL}/products`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
};

export const updateProduct = async (id, formData) => {
  const response = await axios.put(`${API_URL}/products/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
};

export const deleteProduct = async (id) => {
  const response = await axios.delete(`${API_URL}/products/${id}`);
  return response.data;
};

// Banners
export const getBanners = async () => {
  const response = await axios.get(`${API_URL}/banners`);
  return response.data;
};

export const createBanner = async (formData) => {
  const response = await axios.post(`${API_URL}/banners`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
};

export const updateBanner = async (id, formData) => {
  const response = await axios.put(`${API_URL}/banners/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
};

export const deleteBanner = async (id) => {
  const response = await axios.delete(`${API_URL}/banners/${id}`);
  return response.data;
};

// Orders
export const getOrdersAdmin = async (params) => {
  const response = await axios.get(`${API_URL}/orders`, { params });
  return response.data;
};

export const updateOrderStatus = async (id, orderStatus) => {
  const response = await axios.put(`${API_URL}/orders/${id}/status`, {
    orderStatus,
  });
  return response.data;
};

// Users
export const getUsersAdmin = async (params) => {
  const response = await axios.get(`${API_URL}/users`, { params });
  return response.data;
};

export const updateUserRole = async (id, role) => {
  const response = await axios.put(`${API_URL}/users/${id}/role`, { role });
  return response.data;
};

export const deleteUser = async (id) => {
  const response = await axios.delete(`${API_URL}/users/${id}`);
  return response.data;
};
