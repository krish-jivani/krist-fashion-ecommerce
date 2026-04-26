/**
 * Array Utility Functions
 */

/**
 * Fisher-Yates shuffle algorithm for true randomization
 * @param {Array} array - Array to shuffle
 * @returns {Array} Shuffled copy of the array
 */
export const shuffleArray = (array) => {
  if (!array || array.length === 0) return array;

  const shuffled = [...array]; // Create a copy to avoid mutating original
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

/**
 * Seeded shuffle for consistent randomization based on a seed
 * Same seed always produces same shuffle order
 * @param {Array} array - Array to shuffle
 * @param {string|number} seed - Seed for consistent shuffling
 * @returns {Array} Shuffled copy of the array
 */
export const seededShuffle = (array, seed) => {
  if (!array || array.length === 0) return array;

  const shuffled = [...array];

  // Simple seeded random number generator
  const seededRandom = (index) => {
    const x =
      Math.sin(index + parseInt(String(seed).replace(/[^0-9]/g, "") || 0)) *
      10000;
    return x - Math.floor(x);
  };

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(seededRandom(i) * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};
