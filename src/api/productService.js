import apiInstance from "./axios.js";

export const getAllProducts = async (filters = {}) => {
  try {
    const params = new URLSearchParams();
    if (filters.category) params.append("category", filters.category);
    if (filters.search) params.append("search", filters.search);
    if (filters.minPrice) params.append("minPrice", filters.minPrice);
    if (filters.maxPrice) params.append("maxPrice", filters.maxPrice);
    if (filters.sortBy) params.append("sortBy", filters.sortBy);
    if (filters.page) params.append("page", filters.page);
    if (filters.limit) params.append("limit", filters.limit);

    const res = await apiInstance.get(`/products?${params}`);
    return res.data.products;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const getProductById = async (id) => {
  try {
    const res = await apiInstance.get(`/products/${id}`);
    return res.data.product;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const getProductsByCategory = async (category) => {
  try {
    const res = await apiInstance.get("/products", {
      params: { category },
    });
    return res.data.products;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const createProduct = async (productData) => {
  try {
    const res = await apiInstance.post("/products", productData);
    return res.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const updateProduct = async (id, productData) => {
  try {
    const res = await apiInstance.put(`/products/${id}`, productData);
    return res.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const deleteProduct = async (id) => {
  try {
    const res = await apiInstance.delete(`/products/${id}`);
    return res.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const addProductReview = async (productId, reviewData) => {
  try {
    const res = await apiInstance.post(
      `/products/${productId}/review`,
      reviewData
    );
    return res.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const getAllCategories = async () => {
  try {
    const res = await apiInstance.get("/products");
    const products = res.data.products || [];
    const categories = [...new Set(products.map((p) => p.category))];
    return categories.sort();
  } catch (error) {
    throw error.response?.data || error;
  }
};

// import axios from 'axios'

// const API_BASE_URL = 'https://dummyjson.com'

// // Get all products
// export const getAllProducts = async () => {
//   try {
//     const response = await axios.get(`${API_BASE_URL}/products?limit=100`)
//     return response.data.products
//   } catch (error) {
//     throw error
//   }
// }

// // Get single product by ID
// export const getProductById = async (id) => {
//   try {
//     const response = await axios.get(`${API_BASE_URL}/products/${id}`)
//     return response.data
//   } catch (error) {
//     throw error
//   }
// }

// // Get products by category
// export const getProductsByCategory = async (category) => {
//   try {
//     const response = await axios.get(`${API_BASE_URL}/products/category/${category}`)
//     return response.data.products
//   } catch (error) {
//     throw error
//   }
// }

// // Get all categories
// export const getAllCategories = async () => {
//   try {
//     const response = await axios.get(`${API_BASE_URL}/products/categories`)
//     return response.data
//   } catch (error) {
//     throw error
//   }
// }

// // Search products
// export const searchProducts = async (query) => {
//   try {
//     const response = await axios.get(`${API_BASE_URL}/products/search?q=${query}`)
//     return response.data.products
//   } catch (error) {
//     throw error
//   }
// }

// // Get limited products with pagination
// export const getLimitedProducts = async (limit = 20, skip = 0) => {
//   try {
//     const response = await axios.get(`${API_BASE_URL}/products?limit=${limit}&skip=${skip}`)
//     return response.data
//   } catch (error) {
//     throw error
//   }
// }
