import apiInstance from "./axios.js";
import { clearAuthToken, setAuthToken } from "./tokenStorage.js";

export const loginApi = async (credentials) => {
  try {
    const res = await apiInstance.post("/auth/login", {
      email: credentials.email,
      password: credentials.password,
    });
    if (res.data.token) {
      setAuthToken(res.data.token);
    }
    return res.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const registerApi = async (userData) => {
  try {
    const res = await apiInstance.post("/auth/register", {
      name: userData.name,
      email: userData.email,
      password: userData.password,
      confirmPassword: userData.confirmPassword,
    });
    if (res.data.token) {
      setAuthToken(res.data.token);
    }
    return res.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const logoutApi = async () => {
  try {
    await apiInstance.post("/auth/logout");
    clearAuthToken();
  } catch (error) {
    console.error("Logout error:", error);
  }
};

export const getMeApi = async () => {
  try {
    const res = await apiInstance.get("/auth/me");
    return res.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};
