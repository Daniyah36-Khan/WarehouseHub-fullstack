import { createContext, useContext, useMemo } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { KEYS } from "../utils/storage";
import { genId } from "../utils/exportCsv";
import {
  calcProductProfit,
  calcOrderRevenue,
  calcWastageLoss,
  isLowStock,
} from "../utils/calculations";

const DataContext = createContext(null);

const SEED_CATEGORIES = [
  { id: "c1", name: "Electronics" },
  { id: "c2", name: "Grocery" },
  { id: "c3", name: "Home & Kitchen" },
];

const SEED_SUPPLIERS = [
  { id: "s1", name: "Falcon Traders", phone: "0300-1234567", email: "falcon@supply.pk" },
  { id: "s2", name: "Metro Wholesale", phone: "0321-9876543", email: "metro@supply.pk" },
];

const SEED_PRODUCTS = [
  {
    id: "p1",
    name: "Wireless Mouse",
    sku: "SKU-1001",
    barcode: "8901234500011",
    categoryId: "c1",
    supplierId: "s1",
    costPrice: 800,
    sellingPrice: 1400,
    quantity: 42,
    status: "Active",
    date: new Date().toISOString().slice(0, 10),
  },
  {
    id: "p2",
    name: "Basmati Rice 5kg",
    sku: "SKU-1002",
    barcode: "8901234500028",
    categoryId: "c2",
    supplierId: "s2",
    costPrice: 1200,
    sellingPrice: 1550,
    quantity: 8,
    status: "Active",
    date: new Date().toISOString().slice(0, 10),
  },
  {
    id: "p3",
    name: "Non-Stick Frying Pan",
    sku: "SKU-1003",
    barcode: "8901234500035",
    categoryId: "c3",
    supplierId: "s1",
    costPrice: 900,
    sellingPrice: 1750,
    quantity: 3,
    status: "Active",
    date: new Date().toISOString().slice(0, 10),
  },
];

export function DataProvider({ children }) {
  const [products, setProducts] = useLocalStorage(KEYS.PRODUCTS, SEED_PRODUCTS);
  const [categories, setCategories] = useLocalStorage(KEYS.CATEGORIES, SEED_CATEGORIES);
  const [suppliers, setSuppliers] = useLocalStorage(KEYS.SUPPLIERS, SEED_SUPPLIERS);
  const [stockLogs, setStockLogs] = useLocalStorage(KEYS.STOCK_LOGS, []);
  const [orders, setOrders] = useLocalStorage(KEYS.ORDERS, []);
  const [wastage, setWastage] = useLocalStorage(KEYS.WASTAGE, []);
  const [lowStockThreshold, setLowStockThreshold] = useLocalStorage(
    KEYS.LOW_STOCK_THRESHOLD,
    10
  );

  // ---------- Products CRUD ----------
  function addProduct(data) {
    setProducts((prev) => [...prev, { ...data, id: genId("p") }]);
  }
  function updateProduct(id, data) {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...data } : p)));
  }
  function deleteProduct(id) {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }

  // ---------- Categories CRUD ----------
  function addCategory(data) {
    setCategories((prev) => [...prev, { ...data, id: genId("c") }]);
  }
  function updateCategory(id, data) {
    setCategories((prev) => prev.map((c) => (c.id === id ? { ...c, ...data } : c)));
  }
  function deleteCategory(id) {
    setCategories((prev) => prev.filter((c) => c.id !== id));
  }

  // ---------- Suppliers CRUD ----------
  function addSupplier(data) {
    setSuppliers((prev) => [...prev, { ...data, id: genId("s") }]);
  }
  function updateSupplier(id, data) {
    setSuppliers((prev) => prev.map((s) => (s.id === id ? { ...s, ...data } : s)));
  }
  function deleteSupplier(id) {
    setSuppliers((prev) => prev.filter((s) => s.id !== id));
  }

  // ---------- Stock In: increases product quantity ----------
  function stockIn({ productId, qty, note }) {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === productId ? { ...p, quantity: Number(p.quantity) + Number(qty) } : p
      )
    );
    setStockLogs((prev) => [
      {
        id: genId("sl"),
        type: "IN",
        productId,
        qty: Number(qty),
        note,
        date: new Date().toISOString(),
      },
      ...prev,
    ]);
  }

  // ---------- Stock Out: reduces product quantity ----------
  function stockOut({ productId, qty, note }) {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === productId
          ? { ...p, quantity: Math.max(0, Number(p.quantity) - Number(qty)) }
          : p
      )
    );
    setStockLogs((prev) => [
      {
        id: genId("sl"),
        type: "OUT",
        productId,
        qty: Number(qty),
        note,
        date: new Date().toISOString(),
      },
      ...prev,
    ]);
  }

  // ---------- Orders: creating a confirmed order reduces stock (stock out) ----------
  function addOrder(order) {
    const id = genId("o");
    const newOrder = { ...order, id, date: new Date().toISOString(), status: order.status || "Pending" };
    setOrders((prev) => [newOrder, ...prev]);
    if (newOrder.status !== "Pending") {
      applyOrderStock(newOrder);
    }
    return newOrder;
  }

  function applyOrderStock(order) {
    setProducts((prev) => {
      const map = Object.fromEntries(prev.map((p) => [p.id, { ...p }]));
      (order.items || []).forEach((item) => {
        if (map[item.productId]) {
          map[item.productId].quantity = Math.max(
            0,
            Number(map[item.productId].quantity) - Number(item.qty)
          );
        }
      });
      return Object.values(map);
    });
  }

  function updateOrderStatus(id, status) {
    setOrders((prev) => {
      const target = prev.find((o) => o.id === id);
      if (target && target.status === "Pending" && status !== "Pending" && status !== "Cancelled") {
        applyOrderStock(target);
      }
      return prev.map((o) => (o.id === id ? { ...o, status } : o));
    });
  }

  function deleteOrder(id) {
    setOrders((prev) => prev.filter((o) => o.id !== id));
  }

  // ---------- Wastage: reduces stock, tracked as loss ----------
  function addWastage({ productId, qty, reason }) {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === productId
          ? { ...p, quantity: Math.max(0, Number(p.quantity) - Number(qty)) }
          : p
      )
    );
    setWastage((prev) => [
      { id: genId("w"), productId, qty: Number(qty), reason, date: new Date().toISOString() },
      ...prev,
    ]);
  }
  function deleteWastage(id) {
    setWastage((prev) => prev.filter((w) => w.id !== id));
  }

  // ---------- Derived KPIs ----------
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

  const value = {
    products,
    categories,
    suppliers,
    stockLogs,
    orders,
    wastage,
    productsById,
    kpis,
    lowStockProducts,
    lowStockThreshold,
    setLowStockThreshold,
    addProduct,
    updateProduct,
    deleteProduct,
    addCategory,
    updateCategory,
    deleteCategory,
    addSupplier,
    updateSupplier,
    deleteSupplier,
    stockIn,
    stockOut,
    addOrder,
    updateOrderStatus,
    deleteOrder,
    addWastage,
    deleteWastage,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useData must be used within DataProvider");
  return ctx;
}
