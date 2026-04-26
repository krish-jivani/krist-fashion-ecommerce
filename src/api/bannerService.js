import axios from "./axios";

// Public API - no auth required
export const getActiveBanners = async (position = null) => {
  const params = position ? { position } : {};
  const response = await axios.get("/banners", { params });
  return response.data;
};

export const getBannerById = async (id) => {
  const response = await axios.get(`/banners/${id}`);
  return response.data;
};
