import {
  Package,
  Boxes,
  ShoppingCart,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Trash2,
  Clock,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useData } from "../context/DataContext";
import KpiCard from "../components/KpiCard";
import { calcProductProfit, calcOrderRevenue, calcWastageLoss, isLowStock } from "../utils/calculations";

import { fetchProducts } from "../redux/products/productActions";
import { selectProducts } from "../redux/products/productSelectors";
import { fetchCategories } from "../redux/categories/categorySlice";
import { selectCategories } from "../redux/categories/categorySelectors";
import { fetchOrders } from "../redux/orders/orderActions";
import { selectOrders } from "../redux/orders/orderSelectors";
import { fetchWastage } from "../redux/wastage/wastageActions";
import { selectWastage } from "../redux/wastage/wastageSelectors";

const COLORS = ["#FF9900", "#232F3E", "#067D62", "#C7511F", "#007185"];

export default function Dashboard() {
  const { lowStockThreshold } = useData();
  const dispatch = useDispatch();
  const products = useSelector(selectProducts);
  const categories = useSelector(selectCategories);
  const orders = useSelector(selectOrders);
  const wastage = useSelector(selectWastage);

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchCategories());
    dispatch(fetchOrders());
    dispatch(fetchWastage());
  }, [dispatch]);

  const productsById = useMemo(
    () => Object.fromEntries(products.map((p) => [p.id, p])),
    [products]
  );

  const kpis = useMemo(() => {
    const totalProducts = products.length;
    const totalStock = products.reduce((s, p) => s + Number(p.quantity || 0), 0);
    const totalOrders = orders.length;
    const pendingOrders = orders.filter((o) => o.status === "Pending").length;
    const revenue = orders
      .filter((o) => o.status !== "Cancelled")
      .reduce((s, o) => s + calcOrderRevenue(o), 0);
    const inventoryProfit = products.reduce((s, p) => s + calcProductProfit(p), 0);
    const wastageLoss = calcWastageLoss(wastage, productsById);
    const profit = inventoryProfit - wastageLoss;
    return {
      totalProducts,
      totalStock,
      totalOrders,
      pendingOrders,
      revenue,
      profit,
      loss: wastageLoss,
      wastageCount: wastage.reduce((s, w) => s + Number(w.qty || 0), 0),
    };
  }, [products, orders, wastage, productsById]);

  const lowStockProducts = useMemo(
    () => products.filter((p) => isLowStock(p, lowStockThreshold)),
    [products, lowStockThreshold]
  );

  const categoryStock = useMemo(
    () =>
      categories.map((c) => ({
        name: c.name,
        value: products
          .filter((p) => p.categoryId === String(c.id) || p.categoryId === c.id)
          .reduce((s, p) => s + Number(p.quantity || 0), 0),
      })),
    [categories, products]
  );

  const ordersByStatus = useMemo(() => {
    const statuses = ["Pending", "Processing", "Completed", "Cancelled"];
    return statuses.map((s) => ({
      name: s,
      count: orders.filter((o) => o.status === s).length,
    }));
  }, [orders]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-az-navy dark:text-white">Dashboard</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Warehouse overview and key metrics
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard label="Total Products" value={kpis.totalProducts} icon={Package} accent="orange" />
        <KpiCard label="Total Stock" value={kpis.totalStock} icon={Boxes} accent="blue" />
        <KpiCard label="Total Orders" value={kpis.totalOrders} icon={ShoppingCart} accent="orange" />
        <KpiCard
          label="Pending Orders"
          value={kpis.pendingOrders}
          icon={Clock}
          accent="blue"
        />
        <KpiCard
          label="Revenue"
          value={`Rs ${kpis.revenue.toLocaleString()}`}
          icon={DollarSign}
          accent="green"
        />
        <KpiCard
          label="Profit"
          value={`Rs ${kpis.profit.toLocaleString()}`}
          icon={TrendingUp}
          accent="green"
        />
        <KpiCard
          label="Loss"
          value={`Rs ${kpis.loss.toLocaleString()}`}
          icon={TrendingDown}
          accent="red"
        />
        <KpiCard label="Wastage (units)" value={kpis.wastageCount} icon={Trash2} accent="red" />
      </div>

      {lowStockProducts.length > 0 && (
        <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl p-4">
          <p className="text-sm font-semibold text-amber-800 dark:text-amber-300 mb-1">
            Low Stock Alert ({lowStockProducts.length})
          </p>
          <p className="text-sm text-amber-700 dark:text-amber-400">
            {lowStockProducts.map((p) => p.name).join(", ")}
          </p>
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-4">
        <div className="bg-white dark:bg-az-surface-dark rounded-xl border border-gray-100 dark:border-az-border-dark p-4 shadow-sm">
          <h3 className="font-semibold text-az-navy dark:text-white mb-3 text-sm">
            Stock by Category
          </h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={categoryStock} dataKey="value" nameKey="name" outerRadius={90} label>
                {categoryStock.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white dark:bg-az-surface-dark rounded-xl border border-gray-100 dark:border-az-border-dark p-4 shadow-sm">
          <h3 className="font-semibold text-az-navy dark:text-white mb-3 text-sm">
            Orders by Status
          </h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={ordersByStatus}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="count" fill="#FF9900" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
