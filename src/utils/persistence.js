const CART_KEY = "krist_cart_state";
const WISHLIST_KEY = "krist_wishlist_state";

const canUseStorage = () => typeof window !== "undefined";

const readJSON = (key, fallback) => {
  if (!canUseStorage()) return fallback;

  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const writeJSON = (key, value) => {
  if (!canUseStorage()) return;

  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage failures.
  }
};

export const loadCartState = () =>
  readJSON(CART_KEY, { items: [], totalQuantity: 0, totalPrice: 0 });

export const saveCartState = (state) => writeJSON(CART_KEY, state);

export const loadWishlistState = () => readJSON(WISHLIST_KEY, { items: [] });

export const saveWishlistState = (state) => writeJSON(WISHLIST_KEY, state);