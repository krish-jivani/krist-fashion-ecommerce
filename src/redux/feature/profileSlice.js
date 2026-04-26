import { createSlice } from "@reduxjs/toolkit";

const KEY = "profileState";

function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return undefined;
    return JSON.parse(raw);
  } catch {
    return undefined;
  }
}

function saveState(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    return;
  }
}

const initialState = loadState() || {
  settings: {
    emailNotifications: true,
    smsAlerts: false,
    marketingEmails: true,
  },
  addresses: [],
  orders: [],
};

export const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    setSetting(state, action) {
      const { key, value } = action.payload;
      state.settings[key] = value;
      saveState(state);
    },
    addAddress(state, action) {
      const address = action.payload;
      // if first address, set default
      if (state.addresses.length === 0) address.isDefault = true;
      state.addresses.push(address);
      saveState(state);
    },
    updateAddress(state, action) {
      const { id, updates } = action.payload;
      const idx = state.addresses.findIndex((a) => a.id === id);
      if (idx !== -1) {
        state.addresses[idx] = { ...state.addresses[idx], ...updates };
        saveState(state);
      }
    },
    removeAddress(state, action) {
      const id = action.payload;
      state.addresses = state.addresses.filter((a) => a.id !== id);
      // ensure one default remains
      if (!state.addresses.some((a) => a.isDefault) && state.addresses[0]) {
        state.addresses[0].isDefault = true;
      }
      saveState(state);
    },
    setDefaultAddress(state, action) {
      const id = action.payload;
      state.addresses = state.addresses.map((a) => ({
        ...a,
        isDefault: a.id === id,
      }));
      saveState(state);
    },
    addOrder(state, action) {
      state.orders.unshift(action.payload);
      saveState(state);
    },
    clearOrders(state) {
      state.orders = [];
      saveState(state);
    },
  },
});

export const {
  setSetting,
  addAddress,
  updateAddress,
  removeAddress,
  setDefaultAddress,
  addOrder,
  clearOrders,
} = profileSlice.actions;
