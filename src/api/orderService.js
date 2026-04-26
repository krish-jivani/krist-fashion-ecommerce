import apiInstance from "./axios.js";

export const createOrder = async (orderData) => {
  try {
    const res = await apiInstance.post("/orders", orderData);
    return res.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const getOrders = async () => {
  try {
    const res = await apiInstance.get("/orders");
    return res.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const getOrderById = async (id) => {
  try {
    const res = await apiInstance.get(`/orders/${id}`);
    return res.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const cancelOrder = async (id) => {
  try {
    const res = await apiInstance.put(`/orders/${id}/cancel`);
    return res.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const getAllOrders = async () => {
  try {
    const res = await apiInstance.get("/orders/admin/all");
    return res.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const updateOrderStatus = async (id, statusData) => {
  try {
    const res = await apiInstance.put(`/orders/${id}/status`, statusData);
    return res.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};
