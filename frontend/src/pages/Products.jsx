import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Plus, Pencil, Trash2, AlertTriangle } from "lucide-react";
import { useData } from "../context/DataContext";
import { useToast } from "../context/ToastContext";
import DataTable from "../components/DataTable";
import Modal from "../components/Modal";
import ConfirmDialog from "../components/ConfirmDialog";
import { fetchProducts, createProduct, updateProduct, deleteProduct } from "../redux/products/productActions";
import { selectProducts, selectProductsLoading } from "../redux/products/productSelectors";
import { fetchCategories } from "../redux/categories/categorySlice";
import { selectCategories } from "../redux/categories/categorySelectors";
import { fetchSuppliers } from "../redux/suppliers/supplierSlice";
import { selectSuppliers } from "../redux/suppliers/supplierSelectors";

const empty = {
  name: "",
  sku: "",
  barcode: "",
  categoryId: "",
  supplierId: "",
  costPrice: "",
  sellingPrice: "",
  quantity: "",
  status: "Active",
  date: new Date().toISOString().slice(0, 10),
};

export default function Products() {
  const { lowStockThreshold } = useData();
  const { showToast } = useToast();
  const dispatch = useDispatch();
  const products = useSelector(selectProducts);
  const loading = useSelector(selectProductsLoading);
  const categories = useSelector(selectCategories);
  const suppliers = useSelector(selectSuppliers);

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchCategories());
    dispatch(fetchSuppliers());
  }, [dispatch]);

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(empty);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const catName = (id) => categories.find((c) => c.id === id)?.name || "—";
  const supName = (id) => suppliers.find((s) => s.id === id)?.name || "—";

  function openAdd() {
    setEditing(null);
    setForm(empty);
    setModalOpen(true);
  }
  function openEdit(p) {
    setEditing(p);
    setForm(p);
    setModalOpen(true);
  }

  function handleSubmit(e) {
    e.preventDefault();
    const payload = {
      ...form,
      costPrice: Number(form.costPrice),
      sellingPrice: Number(form.sellingPrice),
      quantity: Number(form.quantity),
    };
    if (editing) {
      dispatch(updateProduct({ id: editing.id, payload }));
      showToast("Product updated");
    } else {
      dispatch(createProduct(payload));
      showToast("Product added");
    }
    setModalOpen(false);
  }

  const columns = [
    { key: "name", label: "Product" },
    { key: "sku", label: "SKU" },
    { key: "categoryId", label: "Category", render: (r) => catName(r.categoryId) },
    { key: "supplierId", label: "Supplier", render: (r) => supName(r.supplierId) },
    { key: "costPrice", label: "Cost", render: (r) => `Rs ${Number(r.costPrice).toLocaleString()}` },
    { key: "sellingPrice", label: "Price", render: (r) => `Rs ${Number(r.sellingPrice).toLocaleString()}` },
    {
      key: "quantity",
      label: "Qty",
      render: (r) => (
        <span
          className={`inline-flex items-center gap-1 font-medium ${
            Number(r.quantity) <= Number(lowStockThreshold) ? "text-az-danger" : ""
          }`}
        >
          {Number(r.quantity) <= Number(lowStockThreshold) && <AlertTriangle size={13} />}
          {r.quantity}
        </span>
      ),
    },
    {
      key: "status",
      label: "Status",
      render: (r) => (
        <span
          className={`text-xs px-2 py-0.5 rounded-full font-medium ${
            r.status === "Active"
              ? "bg-emerald-100 text-az-success"
              : "bg-gray-100 text-gray-500"
          }`}
        >
          {r.status}
        </span>
      ),
    },
    {
      key: "actions",
      label: "Actions",
      render: (r) => (
        <div className="flex gap-1.5">
          <button onClick={() => openEdit(r)} className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-white/10 text-az-link">
            <Pencil size={15} />
          </button>
          <button
            onClick={() => setDeleteTarget(r)}
            className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-white/10 text-az-danger"
          >
            <Trash2 size={15} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-az-navy dark:text-white">Products</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Manage your product catalog</p>
        </div>
        <button
          onClick={openAdd}
          className="flex items-center gap-1.5 bg-az-orange hover:bg-az-orange-dark text-az-navy font-semibold text-sm px-4 py-2 rounded-md"
        >
          <Plus size={16} /> Add Product
        </button>
      </div>

      {loading ? (
        <p className="text-sm text-gray-500">Loading products...</p>
      ) : (
        <DataTable
          columns={columns}
          rows={products}
          searchKeys={["name", "sku", "barcode"]}
        />
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? "Edit Product" : "Add Product"} wide>
        <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-4">
          <Field label="Product Name" required value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
          <Field label="SKU" required value={form.sku} onChange={(v) => setForm({ ...form, sku: v })} />
          <Field label="Barcode" value={form.barcode} onChange={(v) => setForm({ ...form, barcode: v })} />
          <SelectField
            label="Category"
            required
            value={form.categoryId}
            onChange={(v) => setForm({ ...form, categoryId: v })}
            options={categories.map((c) => ({ value: c.id, label: c.name }))}
          />
          <SelectField
            label="Supplier"
            required
            value={form.supplierId}
            onChange={(v) => setForm({ ...form, supplierId: v })}
            options={suppliers.map((s) => ({ value: s.id, label: s.name }))}
          />
          <Field label="Cost Price" type="number" required value={form.costPrice} onChange={(v) => setForm({ ...form, costPrice: v })} />
          <Field label="Selling Price" type="number" required value={form.sellingPrice} onChange={(v) => setForm({ ...form, sellingPrice: v })} />
          <Field label="Quantity" type="number" required value={form.quantity} onChange={(v) => setForm({ ...form, quantity: v })} />
          <SelectField
            label="Status"
            value={form.status}
            onChange={(v) => setForm({ ...form, status: v })}
            options={[{ value: "Active", label: "Active" }, { value: "Inactive", label: "Inactive" }]}
          />
          <Field label="Date" type="date" value={form.date} onChange={(v) => setForm({ ...form, date: v })} />

          <div className="sm:col-span-2 flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 text-sm rounded-md border border-gray-300 dark:border-az-border-dark">
              Cancel
            </button>
            <button type="submit" className="px-4 py-2 text-sm rounded-md bg-az-orange hover:bg-az-orange-dark text-az-navy font-semibold">
              {editing ? "Save Changes" : "Add Product"}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          dispatch(deleteProduct(deleteTarget.id));
          showToast("Product deleted", "error");
        }}
        message={`Delete "${deleteTarget?.name}"? This cannot be undone.`}
      />
    </div>
  );
}

export function Field({ label, value, onChange, type = "text", required = false }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{label}</label>
      <input
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 border border-gray-300 dark:border-az-border-dark bg-transparent rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-az-orange"
      />
    </div>
  );
}

export function SelectField({ label, value, onChange, options, required = false }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{label}</label>
      <select
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 border border-gray-300 dark:border-az-border-dark bg-transparent rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-az-orange"
      >
        <option value="">Select...</option>
        {options.map((o) => (
          <option key={o.value} value={o.value} className="text-black">
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}
