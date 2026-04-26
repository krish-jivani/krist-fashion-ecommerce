const DEFAULT_API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";

const getApiOrigin = (apiBaseUrl = DEFAULT_API_BASE_URL) =>
  apiBaseUrl.replace(/\/api\/?$/, "");

export const resolveImageUrl = (
  url,
  { placeholder = "/api/placeholder?h=300&w=300", apiBaseUrl } = {},
) => {
  if (!url) return placeholder;
  if (url.startsWith("http") || url.startsWith("data:")) return url;
  if (url.startsWith("/")) return `${getApiOrigin(apiBaseUrl)}${url}`;
  return url;
};

export const getPrimaryProductImage = (
  product,
  { placeholder = "/api/placeholder?h=300&w=300", apiBaseUrl } = {},
) => {
  if (product?.images && product.images.length > 0) {
    const firstImg = product.images[0];
    const url = typeof firstImg === "string" ? firstImg : firstImg?.url;
    return resolveImageUrl(url, { placeholder, apiBaseUrl });
  }

  if (product?.image) {
    return resolveImageUrl(product.image, { placeholder, apiBaseUrl });
  }

  if (product?.thumbnail) {
    return resolveImageUrl(product.thumbnail, { placeholder, apiBaseUrl });
  }

  return placeholder;
};
