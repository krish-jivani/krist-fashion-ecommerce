/**
 * Product Utility Functions
 */

/**
 * Get images filtered by color
 * @param {Array} images - Product images array
 * @param {String} selectedColor - Selected color name
 * @returns {Array} Filtered images for the selected color
 */
export const getImagesByColor = (images, selectedColor) => {
  if (!images || images.length === 0) return [];

  // Check if any images have color metadata
  const hasColorMetadata = images.some(
    (img) => typeof img === "object" && img.color && img.color.trim() !== "",
  );

  // If no images have color metadata, show all images (backward compatibility for old products)
  if (!hasColorMetadata) {
    console.log("No color metadata found, showing all images");
    return images.map((img) => ({
      url: typeof img === "string" ? img : img.url,
      alt: typeof img === "object" ? img.alt : "Product image",
    }));
  }

  // If color metadata exists but no color selected, show all images
  if (!selectedColor || selectedColor.trim() === "") {
    return images.map((img) => ({
      url: typeof img === "string" ? img : img.url,
      alt: typeof img === "object" ? img.alt : "Product image",
    }));
  }

  // Filter images by color - exact match with case-insensitive comparison
  const coloredImages = images.filter((img) => {
    if (typeof img === "string") return false;

    const imgColor = (img.color || "").trim();
    const searchColor = selectedColor.trim();

    // Case-insensitive comparison
    return imgColor.toLowerCase() === searchColor.toLowerCase();
  });

  // If we found images for this color, return them
  if (coloredImages.length > 0) {
    console.log(
      `Found ${coloredImages.length} images for color: ${selectedColor}`,
    );
    return coloredImages.map((img) => ({
      url: typeof img === "object" ? img.url : img,
      alt: typeof img === "object" ? img.alt : "Product image",
    }));
  }

  // If no exact match found, show all images as fallback
  console.log(
    `No images found for color: ${selectedColor}, showing all images`,
  );
  return images.map((img) => ({
    url: typeof img === "string" ? img : img.url,
    alt: typeof img === "object" ? img.alt : "Product image",
  }));
};

/**
 * Get unique colors from product
 * @param {Object} product - Product object
 * @returns {Array} Array of color objects or strings
 */
export const getProductColors = (product) => {
  if (!product.colors) return [];

  // Handle both new format (objects) and old format (strings)
  return product.colors.map((color) => ({
    name: typeof color === "object" ? color.name : color,
    hex: typeof color === "object" ? color.hex : "#999",
  }));
};

/**
 * Get primary image URL for a product
 * @param {Object} product - Product object
 * @param {String} selectedColor - Optional color filter
 * @returns {String} Image URL
 */
export const getPrimaryImage = (product, selectedColor = null) => {
  if (!product.images || product.images.length === 0) {
    return "/api/placeholder?h=400&w=300";
  }

  const images = getImagesByColor(product.images, selectedColor);
  if (images.length === 0) {
    return "/api/placeholder?h=400&w=300";
  }

  const primaryImage = images[0];
  const imageUrl =
    typeof primaryImage === "string" ? primaryImage : primaryImage.url;

  // Add protocol if missing
  return imageUrl.startsWith("http")
    ? imageUrl
    : `http://localhost:5000${imageUrl}`;
};

/**
 * Get all images with proper URLs for a product
 * @param {Object} product - Product object
 * @param {String} selectedColor - Optional color filter
 * @returns {Array} Array of image objects with full URLs
 */
export const getProductImages = (product, selectedColor = null) => {
  if (!product.images || product.images.length === 0) {
    return [
      {
        url: "/api/placeholder?h=500&w=500",
        alt: "Product image",
      },
    ];
  }

  const images = getImagesByColor(product.images, selectedColor);
  return images.map((img) => ({
    url: img.url.startsWith("http")
      ? img.url
      : `http://localhost:5000${img.url}`,
    alt: img.alt || product.name || "Product image",
  }));
};

/**
 * Calculate discount amount
 * @param {Number} originalPrice - Original price
 * @param {Number} sellingPrice - Selling price
 * @returns {Number} Discount percentage
 */
export const calculateDiscount = (originalPrice, sellingPrice) => {
  if (!originalPrice || originalPrice <= sellingPrice) return 0;
  return Math.round(((originalPrice - sellingPrice) / originalPrice) * 100);
};

/**
 * Get display price with discount
 * @param {Object} product - Product object
 * @returns {Object} Price info object
 */
export const getPriceInfo = (product) => {
  return {
    current: product.price,
    original: product.originalPrice || product.price,
    discount: product.discount || 0,
    discountedPrice: product.originalPrice
      ? Math.round(
          product.originalPrice -
            (product.originalPrice * product.discount) / 100,
        )
      : product.price,
  };
};
