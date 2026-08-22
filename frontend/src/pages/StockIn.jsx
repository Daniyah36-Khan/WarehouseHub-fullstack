import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ArrowDownToLine } from "lucide-react";
import { useData } from "../context/DataContext";
import { useToast } from "../context/ToastContext";
import DataTable from "../components/DataTable";
import { Field, SelectField } from "./Products";
import { fetchStockLogs, stockIn as stockInAction } from "../redux/stock/stockActions";
import { selectStockLogs } from "../redux/stock/stockSelectors";
import { fetchProducts } from "../redux/products/productActions";
import { selectProducts } from "../redux/products/productSelectors";

export default function StockIn() {
  const { showToast } = useToast();
  const dispatch = useDispatch();
  const products = useSelector(selectProducts);
  const stockLogs = useSelector(selectStockLogs);
  const [form, setForm] = useState({ productId: "", qty: "", note: "" });

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchStockLogs());
  }, [dispatch]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.productId || !form.qty) return;
    await dispatch(stockInAction(form));
    dispatch(fetchProducts());
    showToast("Stock added successfully");
    setForm({ productId: "", qty: "", note: "" });
  }

  const inLogs = stockLogs.filter((l) => l.type === "IN");
  const productName = (id) => products.find((p) => p.id === id)?.name || "—";

  const columns = [
    { key: "date", label: "Date", render: (r) => new Date(r.date).toLocaleString() },
    { key: "productId", label: "Product", render: (r) => productName(r.productId) },
    { key: "qty", label: "Qty Added", render: (r) => `+${r.qty}` },
    { key: "note", label: "Note" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-az-navy dark:text-white">Stock In</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">Receive new stock into inventory</p>
      </div>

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
            options={products.map((p) => ({ value: p.id, label: `${p.name} (${p.sku})` }))}
          />
        </div>
        <Field label="Quantity" type="number" required value={form.qty} onChange={(v) => setForm({ ...form, qty: v })} />
        <Field label="Note (optional)" value={form.note} onChange={(v) => setForm({ ...form, note: v })} />
        <button
          type="submit"
          className="sm:col-span-4 flex items-center justify-center gap-2 bg-az-orange hover:bg-az-orange-dark text-az-navy font-semibold text-sm px-4 py-2.5 rounded-md"
        >
          <ArrowDownToLine size={16} /> Add Stock
        </button>
      </form>

      <div>
        <h2 className="text-sm font-semibold text-az-navy dark:text-white mb-2">Stock In History</h2>
        <DataTable columns={columns} rows={inLogs} searchKeys={[]} />
      </div>
    </div>
  );
}
