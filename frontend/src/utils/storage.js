// Thin wrapper around localStorage with JSON + fallback
export function getItem(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function setItem(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error("Storage write failed", e);
  }
}

export function removeItem(key) {
  localStorage.removeItem(key);
}

export const KEYS = {
  USERS: "awms_users",
  SESSION: "awms_session",
  PRODUCTS: "awms_products",
  CATEGORIES: "awms_categories",
  SUPPLIERS: "awms_suppliers",
  STOCK_LOGS: "awms_stock_logs",
  ORDERS: "awms_orders",
  WASTAGE: "awms_wastage",
  THEME: "awms_theme",
  LOW_STOCK_THRESHOLD: "awms_low_stock_threshold",
};
