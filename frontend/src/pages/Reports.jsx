import { Download } from "lucide-react";
import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../redux/products/productActions";
import { selectProducts } from "../redux/products/productSelectors";
import { fetchCategories } from "../redux/categories/categorySlice";
import { selectCategories } from "../redux/categories/categorySelectors";
import { fetchSuppliers } from "../redux/suppliers/supplierSlice";
import { selectSuppliers } from "../redux/suppliers/supplierSelectors";
import { fetchOrders } from "../redux/orders/orderActions";
import { selectOrders } from "../redux/orders/orderSelectors";
import { fetchWastage } from "../redux/wastage/wastageActions";
import { selectWastage } from "../redux/wastage/wastageSelectors";
import { calcWastageLoss, calcOrderRevenue as calcRev } from "../utils/calculations";
import { useToast } from "../context/ToastContext";
import { exportToCsv } from "../utils/exportCsv";
import { calcOrderRevenue, calcProductProfit } from "../utils/calculations";
import KpiCard from "../components/KpiCard";
import { DollarSign, TrendingUp, TrendingDown, Package } from "lucide-react";

export default function Reports() {
  const { showToast } = useToast();
  const dispatch = useDispatch();
  const products = useSelector(selectProducts);
  const categories = useSelector(selectCategories);
  const suppliers = useSelector(selectSuppliers);
  const orders = useSelector(selectOrders);
  const wastage = useSelector(selectWastage);

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchCategories());
    dispatch(fetchSuppliers());
    dispatch(fetchOrders());
    dispatch(fetchWastage());
  }, [dispatch]);

  const productsById = useMemo(() => Object.fromEntries(products.map((p) => [p.id, p])), [products]);

  const kpis = useMemo(() => {
    const revenue = orders.filter((o) => o.status !== "Cancelled").reduce((s, o) => s + calcRev(o), 0);
    const inventoryProfit = products.reduce((s, p) => s + calcProductProfit(p), 0);
    const loss = calcWastageLoss(wastage, productsById);
    return { revenue, profit: inventoryProfit - loss, loss, totalProducts: products.length };
  }, [products, orders, wastage, productsById]);

  function exportProducts() {
    exportToCsv(
      "products_report.csv",
      products.map((p) => ({
        Name: p.name,
        SKU: p.sku,
        Category: categories.find((c) => c.id === p.categoryId)?.name || "",
        Supplier: suppliers.find((s) => s.id === p.supplierId)?.name || "",
        CostPrice: p.costPrice,
        SellingPrice: p.sellingPrice,
        Quantity: p.quantity,
        Profit: calcProductProfit(p),
        Status: p.status,
      }))
    );
    showToast("Products report exported");
  }

  function exportOrders() {
    exportToCsv(
      "orders_report.csv",
      orders.map((o) => ({
        OrderID: o.id,
        Customer: o.customerName,
        Date: new Date(o.date).toLocaleDateString(),
        Items: o.items.length,
        Revenue: calcOrderRevenue(o),
        Status: o.status,
      }))
    );
    showToast("Orders report exported");
  }

  function exportWastage() {
    exportToCsv(
      "wastage_report.csv",
      wastage.map((w) => ({
        Date: new Date(w.date).toLocaleDateString(),
        Product: productsById[w.productId]?.name || "",
        Quantity: w.qty,
        Reason: w.reason,
        LossValue: (productsById[w.productId]?.costPrice || 0) * w.qty,
      }))
    );
    showToast("Wastage report exported");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-az-navy dark:text-white">Reports</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">Export data and review summary financials</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard label="Revenue" value={`Rs ${kpis.revenue.toLocaleString()}`} icon={DollarSign} accent="green" />
        <KpiCard label="Profit" value={`Rs ${kpis.profit.toLocaleString()}`} icon={TrendingUp} accent="green" />
        <KpiCard label="Loss" value={`Rs ${kpis.loss.toLocaleString()}`} icon={TrendingDown} accent="red" />
        <KpiCard label="Products Tracked" value={kpis.totalProducts} icon={Package} accent="orange" />
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <ReportCard title="Products Report" desc="Full catalog with pricing & profit" onExport={exportProducts} />
        <ReportCard title="Orders Report" desc="All orders with revenue & status" onExport={exportOrders} />
        <ReportCard title="Wastage Report" desc="Losses from damaged/expired stock" onExport={exportWastage} />
      </div>
    </div>
  );
}

function ReportCard({ title, desc, onExport }) {
  return (
    <div className="bg-white dark:bg-az-surface-dark rounded-xl border border-gray-100 dark:border-az-border-dark p-5 shadow-sm flex flex-col">
      <h3 className="font-semibold text-az-navy dark:text-white text-sm">{title}</h3>
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 flex-1">{desc}</p>
      <button
        onClick={onExport}
        className="mt-4 flex items-center justify-center gap-1.5 text-sm bg-az-navy hover:bg-az-navy-light text-white font-medium px-3 py-2 rounded-md"
      >
        <Download size={15} /> Export CSV
      </button>
    </div>
  );
}
