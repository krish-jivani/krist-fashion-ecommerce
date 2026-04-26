/**
 * Rating Utility Functions
 */

/**
 * Seeded random number generator based on product ID
 * Ensures same product always gets same rating across refreshes
 * @param {string} seed - Product ID or unique identifier
 * @returns {number} Random number between 0 and 1
 */
const seededRandom = (seed) => {
  const x =
    Math.sin(parseInt(seed.toString().replace(/[^0-9]/g, "") || 0)) * 10000;
  return x - Math.floor(x);
};

/**
 * Generate a consistent random rating between 4.0 and 5.0 based on product ID
 * @param {string} productId - Product ID for seeding
 * @returns {number} Random rating between 4.0 and 5.0
 */
export const generateRandomRating = (productId) => {
  if (!productId) {
    // Fallback if no ID provided
    return parseFloat((Math.random() * 1 + 4).toFixed(1));
  }
  const randomValue = seededRandom(productId);
  return parseFloat((randomValue * 1 + 4).toFixed(1));
};

/**
 * Get rating for a product (use existing or generate consistent random)
 * @param {number} existingRating - Existing product rating
 * @param {string} productId - Product ID for consistent rating generation
 * @returns {number} Rating between 4.0 and 5.0
 */
export const getProductRating = (existingRating, productId) => {
  if (existingRating && existingRating > 0) {
    return Number(existingRating);
  }
  return generateRandomRating(productId);
};
