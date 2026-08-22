import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ArrowUpFromLine } from "lucide-react";
import { useData } from "../context/DataContext";
import { useToast } from "../context/ToastContext";
import DataTable from "../components/DataTable";
import { Field, SelectField } from "./Products";
import { fetchStockLogs, stockOut as stockOutAction } from "../redux/stock/stockActions";
import { selectStockLogs } from "../redux/stock/stockSelectors";
import { fetchProducts } from "../redux/products/productActions";
import { selectProducts } from "../redux/products/productSelectors";

export default function StockOut() {
  const { showToast } = useToast();
  const dispatch = useDispatch();
  const products = useSelector(selectProducts);
  const stockLogs = useSelector(selectStockLogs);
  const [form, setForm] = useState({ productId: "", qty: "", note: "" });
  const [error, setError] = useState("");

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchStockLogs());
  }, [dispatch]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    const product = products.find((p) => p.id === form.productId);
    if (!product || !form.qty) return;
    if (Number(form.qty) > Number(product.quantity)) {
      setError(`Only ${product.quantity} units available in stock.`);
      return;
    }
    await dispatch(stockOutAction(form));
    dispatch(fetchProducts());
    showToast("Stock removed successfully");
    setForm({ productId: "", qty: "", note: "" });
  }

  const outLogs = stockLogs.filter((l) => l.type === "OUT");
  const productName = (id) => products.find((p) => p.id === id)?.name || "—";

  const columns = [
    { key: "date", label: "Date", render: (r) => new Date(r.date).toLocaleString() },
    { key: "productId", label: "Product", render: (r) => productName(r.productId) },
    { key: "qty", label: "Qty Removed", render: (r) => `-${r.qty}` },
    { key: "note", label: "Note" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-az-navy dark:text-white">Stock Out</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">Remove stock from inventory</p>
      </div>

      {error && (
        <div className="text-sm bg-red-50 text-az-danger border border-red-200 rounded-md px-3 py-2">
          {error}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-az-surface-dark rounded-xl border border-gray-100 dark:border-az-border-dark p-5 shadow-sm grid sm:grid-cols-4 gap-4 items-end"
      >
        <div className="sm:col-span-2">
          <SelectField
            label="Product"
            required
            value={form.productId}
            onChange={(v) => setForm({ ...form, productId: v })}
            options={products.map((p) => ({ value: p.id, label: `${p.name} (${p.quantity} in stock)` }))}
          />
        </div>
        <Field label="Quantity" type="number" required value={form.qty} onChange={(v) => setForm({ ...form, qty: v })} />
        <Field label="Note (optional)" value={form.note} onChange={(v) => setForm({ ...form, note: v })} />
        <button
          type="submit"
          className="sm:col-span-4 flex items-center justify-center gap-2 bg-az-navy hover:bg-az-navy-light text-white font-semibold text-sm px-4 py-2.5 rounded-md"
        >
          <ArrowUpFromLine size={16} /> Remove Stock
        </button>
      </form>

      <div>
        <h2 className="text-sm font-semibold text-az-navy dark:text-white mb-2">Stock Out History</h2>
        <DataTable columns={columns} rows={outLogs} searchKeys={[]} />
      </div>
    </div>
  );
}
