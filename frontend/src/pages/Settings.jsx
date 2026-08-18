import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";
import { useToast } from "../context/ToastContext";
import { useDarkMode } from "../hooks/useDarkMode";
import ConfirmDialog from "../components/ConfirmDialog";

export default function Settings() {
  const { user } = useAuth();
  const { lowStockThreshold, setLowStockThreshold } = useData();
  const { showToast } = useToast();
  const [dark, setDark] = useDarkMode();
  const [threshold, setThreshold] = useState(lowStockThreshold);
  const [confirmReset, setConfirmReset] = useState(false);

  function saveThreshold(e) {
    e.preventDefault();
    setLowStockThreshold(Number(threshold));
    showToast("Low stock threshold updated");
  }

  function resetData() {
    localStorage.clear();
    showToast("All data cleared. Reloading...", "error");
    setTimeout(() => window.location.reload(), 800);
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-xl font-bold text-az-navy dark:text-white">Settings</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">Manage your account and preferences</p>
      </div>

      <section className="bg-white dark:bg-az-surface-dark rounded-xl border border-gray-100 dark:border-az-border-dark p-5 shadow-sm">
        <h2 className="font-semibold text-az-navy dark:text-white text-sm mb-3">Profile</h2>
        <p className="text-sm text-gray-600 dark:text-gray-300">{user?.name}</p>
        <p className="text-sm text-gray-500 dark:text-gray-400">{user?.email}</p>
      </section>

      <section className="bg-white dark:bg-az-surface-dark rounded-xl border border-gray-100 dark:border-az-border-dark p-5 shadow-sm">
        <h2 className="font-semibold text-az-navy dark:text-white text-sm mb-3">Appearance</h2>
        <label className="flex items-center justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-300">Dark Mode</span>
          <button
            onClick={() => setDark((d) => !d)}
            className={`w-11 h-6 rounded-full transition-colors relative ${dark ? "bg-az-orange" : "bg-gray-300"}`}
          >
            <span
              className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                dark ? "translate-x-5" : "translate-x-0.5"
              }`}
            />
          </button>
        </label>
      </section>

      <section className="bg-white dark:bg-az-surface-dark rounded-xl border border-gray-100 dark:border-az-border-dark p-5 shadow-sm">
        <h2 className="font-semibold text-az-navy dark:text-white text-sm mb-3">Inventory</h2>
        <form onSubmit={saveThreshold} className="flex items-end gap-3">
          <div className="flex-1 max-w-[160px]">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Low Stock Threshold
            </label>
            <input
              type="number"
              min="0"
              value={threshold}
              onChange={(e) => setThreshold(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-az-border-dark bg-transparent rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-az-orange"
            />
          </div>
          <button type="submit" className="bg-az-orange hover:bg-az-orange-dark text-az-navy font-semibold text-sm px-4 py-2 rounded-md">
            Save
          </button>
        </form>
      </section>

      <section className="bg-white dark:bg-az-surface-dark rounded-xl border border-red-200 dark:border-red-900/40 p-5 shadow-sm">
        <h2 className="font-semibold text-az-danger text-sm mb-2">Danger Zone</h2>
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
          This clears all locally stored data (products, orders, users) and cannot be undone.
        </p>
        <button
          onClick={() => setConfirmReset(true)}
          className="text-sm border border-az-danger text-az-danger px-4 py-2 rounded-md hover:bg-red-50 dark:hover:bg-red-900/20"
        >
          Reset All Data
        </button>
      </section>

      <ConfirmDialog
        open={confirmReset}
        onClose={() => setConfirmReset(false)}
        onConfirm={resetData}
        title="Reset all data?"
        message="This permanently deletes every product, order, and account stored in this browser."
      />
    </div>
  );
}
