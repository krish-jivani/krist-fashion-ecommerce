import apiInstance from "./axios.js";
import { clearAuthToken } from "./tokenStorage.js";

export const getProfile = async () => {
  try {
    const res = await apiInstance.get("/user/profile");
    return res.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const updateProfile = async (profileData) => {
  try {
    const res = await apiInstance.put("/user/profile", profileData);
    return res.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const changePassword = async (passwordData) => {
  try {
    const res = await apiInstance.put("/user/change-password", passwordData);
    return res.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const deleteAccount = async () => {
  try {
    const res = await apiInstance.delete("/user/account");
    clearAuthToken();
    return res.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};
