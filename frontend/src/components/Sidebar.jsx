import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  Tags,
  Truck,
  ArrowDownToLine,
  ArrowUpFromLine,
  ShoppingCart,
  Trash2,
  FileBarChart,
  Settings as SettingsIcon,
  X,
} from "lucide-react";

const links = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/products", label: "Products", icon: Package },
  { to: "/categories", label: "Categories", icon: Tags },
  { to: "/suppliers", label: "Suppliers", icon: Truck },
  { to: "/stock-in", label: "Stock In", icon: ArrowDownToLine },
  { to: "/stock-out", label: "Stock Out", icon: ArrowUpFromLine },
  { to: "/orders", label: "Orders", icon: ShoppingCart },
  { to: "/wastage", label: "Wastage", icon: Trash2 },
  { to: "/reports", label: "Reports", icon: FileBarChart },
  { to: "/settings", label: "Settings", icon: SettingsIcon },
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen w-64 bg-az-navy text-gray-200 z-40 transform transition-transform duration-200 flex flex-col
        ${open ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
      >
        <div className="h-16 flex items-center justify-between px-4 border-b border-white/10">
          <span className="font-bold text-white text-lg">
            warehouse<span className="text-az-orange">hub</span>
          </span>
          <button onClick={onClose} className="lg:hidden text-gray-300">
            <X size={22} />
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto py-3">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 mx-2 my-0.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-az-orange text-az-navy"
                    : "hover:bg-white/10 text-gray-200"
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="px-4 py-3 text-xs text-gray-400 border-t border-white/10">
          Amazon Warehouse Store Mgmt v1.0
        </div>
      </aside>
    </>
  );
}
