import { useState, useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Trash2 } from "lucide-react";
import { useData } from "../context/DataContext";
import { useToast } from "../context/ToastContext";
import DataTable from "../components/DataTable";
import { Field, SelectField } from "./Products";
import { fetchWastage, createWastage, deleteWastage as deleteWastageAction } from "../redux/wastage/wastageActions";
import { selectWastage } from "../redux/wastage/wastageSelectors";
import { fetchProducts } from "../redux/products/productActions";
import { selectProducts } from "../redux/products/productSelectors";

export default function Wastage() {
  const { showToast } = useToast();
  const dispatch = useDispatch();
  const products = useSelector(selectProducts);
  const wastage = useSelector(selectWastage);
  const productsById = useMemo(() => Object.fromEntries(products.map((p) => [p.id, p])), [products]);
  const [form, setForm] = useState({ productId: "", qty: "", reason: "" });
  const [error, setError] = useState("");

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchWastage());
  }, [dispatch]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    const product = products.find((p) => p.id === form.productId);
    if (!product || !form.qty) return;
    if (Number(form.qty) > Number(product.quantity)) {
      setError(`Only ${product.quantity} units available.`);
      return;
    }
    await dispatch(createWastage(form));
    dispatch(fetchProducts());
    showToast("Wastage recorded");
    setForm({ productId: "", qty: "", reason: "" });
  }

  const productName = (id) => products.find((p) => p.id === id)?.name || "—";

  const columns = [
    { key: "date", label: "Date", render: (r) => new Date(r.date).toLocaleString() },
    { key: "productId", label: "Product", render: (r) => productName(r.productId) },
    { key: "qty", label: "Qty" },
    { key: "reason", label: "Reason" },
    {
      key: "loss",
      label: "Loss Value",
      render: (r) => {
        const p = productsById[r.productId];
        const cost = p ? Number(p.costPrice) : 0;
        return `Rs ${(cost * r.qty).toLocaleString()}`;
      },
    },
    {
      key: "actions",
      label: "",
      render: (r) => (
        <button
          onClick={() => {
            dispatch(deleteWastageAction(r.id));
            showToast("Entry removed", "error");
          }}
          className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-white/10 text-az-danger"
        >
          <Trash2 size={15} />
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-az-navy dark:text-white">Wastage</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Track damaged, expired, or lost stock — contributes to loss calculations
        </p>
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
        <Field label="Reason" required value={form.reason} onChange={(v) => setForm({ ...form, reason: v })} />
        <button
          type="submit"
          className="sm:col-span-4 flex items-center justify-center gap-2 bg-az-danger hover:opacity-90 text-white font-semibold text-sm px-4 py-2.5 rounded-md"
        >
          <Trash2 size={16} /> Record Wastage
        </button>
      </form>

      <DataTable columns={columns} rows={wastage} searchKeys={["reason"]} />
    </div>
  );
}
