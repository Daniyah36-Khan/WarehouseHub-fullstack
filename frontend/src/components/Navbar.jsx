import { Menu, Moon, Sun, LogOut, AlertTriangle } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Navbar({ onMenuClick, dark, setDark }) {
  const { user, logout } = useAuth();
  const { lowStockProducts } = useData();
  const navigate = useNavigate();
  const [showAlerts, setShowAlerts] = useState(false);

  return (
    <header className="sticky top-0 z-20 h-16 bg-az-navy-light text-white flex items-center px-4 gap-3 shadow">
      <button onClick={onMenuClick} className="lg:hidden">
        <Menu size={22} />
      </button>
      <div className="flex-1" />

      <div className="relative">
        <button
          onClick={() => setShowAlerts((s) => !s)}
          className="relative p-2 rounded-full hover:bg-white/10"
          aria-label="Low stock alerts"
        >
          <AlertTriangle size={19} />
          {lowStockProducts.length > 0 && (
            <span className="absolute -top-0.5 -right-0.5 bg-az-orange text-az-navy text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
              {lowStockProducts.length}
            </span>
          )}
        </button>
        {showAlerts && (
          <div className="absolute right-0 mt-2 w-72 bg-white dark:bg-az-surface-dark text-gray-800 dark:text-gray-100 rounded-lg shadow-xl py-2 max-h-80 overflow-y-auto">
            <p className="px-3 pb-2 text-xs font-semibold uppercase text-gray-500 dark:text-gray-400 border-b border-gray-100 dark:border-az-border-dark">
              Low Stock Alerts
            </p>
            {lowStockProducts.length === 0 ? (
              <p className="px-3 py-3 text-sm text-gray-500">All stock levels healthy.</p>
            ) : (
              lowStockProducts.map((p) => (
                <div key={p.id} className="px-3 py-2 text-sm flex justify-between">
                  <span>{p.name}</span>
                  <span className="text-az-danger font-semibold">{p.quantity} left</span>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      <button
        onClick={() => setDark((d) => !d)}
        className="p-2 rounded-full hover:bg-white/10"
        aria-label="Toggle dark mode"
      >
        {dark ? <Sun size={19} /> : <Moon size={19} />}
      </button>

      <div className="hidden sm:flex flex-col items-end leading-tight ml-1">
        <span className="text-sm font-medium">{user?.name}</span>
        <span className="text-[11px] text-gray-300">{user?.email}</span>
      </div>

      <button
        onClick={() => {
          logout();
          navigate("/login");
        }}
        className="p-2 rounded-full hover:bg-white/10"
        aria-label="Log out"
        title="Log out"
      >
        <LogOut size={19} />
      </button>
    </header>
  );
}
