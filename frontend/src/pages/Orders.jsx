import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Plus, Trash2, X } from "lucide-react";
import { useData } from "../context/DataContext";
import { useToast } from "../context/ToastContext";
import DataTable from "../components/DataTable";
import Modal from "../components/Modal";
import ConfirmDialog from "../components/ConfirmDialog";
import { SelectField } from "./Products";
import { calcOrderRevenue } from "../utils/calculations";
import { fetchOrders, createOrder, updateOrderStatus as updateOrderStatusAction, deleteOrder as deleteOrderAction } from "../redux/orders/orderActions";
import { selectOrders } from "../redux/orders/orderSelectors";
import { fetchProducts } from "../redux/products/productActions";
import { selectProducts } from "../redux/products/productSelectors";

const STATUSES = ["Pending", "Processing", "Completed", "Cancelled"];

export default function Orders() {
  const { showToast } = useToast();
  const dispatch = useDispatch();
  const products = useSelector(selectProducts);
  const orders = useSelector(selectOrders);

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchOrders());
  }, [dispatch]);
  const [modalOpen, setModalOpen] = useState(false);
  const [customer, setCustomer] = useState("");
  const [items, setItems] = useState([{ productId: "", qty: 1 }]);
  const [deleteTarget, setDeleteTarget] = useState(null);

  function addItemRow() {
    setItems([...items, { productId: "", qty: 1 }]);
  }
  function updateItem(i, field, value) {
    const next = [...items];
    next[i] = { ...next[i], [field]: value };
    setItems(next);
  }
  function removeItem(i) {
    setItems(items.filter((_, idx) => idx !== i));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const validItems = items
      .filter((it) => it.productId && it.qty)
      .map((it) => {
        const p = products.find((pr) => pr.id === it.productId);
        return { productId: it.productId, qty: Number(it.qty), price: p?.sellingPrice || 0 };
      });
    if (!customer || validItems.length === 0) return;
    await dispatch(createOrder({ customerName: customer, items: validItems, status: "Pending" }));
    dispatch(fetchProducts());
    showToast("Order created");
    setModalOpen(false);
    setCustomer("");
    setItems([{ productId: "", qty: 1 }]);
  }

  const productName = (id) => products.find((p) => p.id === id)?.name || "—";

  const columns = [
    { key: "id", label: "Order ID", render: (r) => `ORD-${String(r.id).padStart(4, "0")}` },
    { key: "customer", label: "Customer", render: (r) => r.customerName },
    { key: "date", label: "Date", render: (r) => new Date(r.date).toLocaleDateString() },
    {
      key: "items",
      label: "Items",
      render: (r) => r.items.map((it) => `${productName(it.productId)} x${it.qty}`).join(", "),
    },
    { key: "revenue", label: "Total", render: (r) => `Rs ${calcOrderRevenue(r).toLocaleString()}` },
    {
      key: "status",
      label: "Status",
      render: (r) => (
        <select
          value={r.status}
          onChange={(e) => {
            dispatch(updateOrderStatusAction({ id: r.id, status: e.target.value }));
            dispatch(fetchProducts());
            showToast(`Order marked ${e.target.value}`);
          }}
          className="text-xs px-2 py-1 rounded-md border border-gray-200 dark:border-az-border-dark bg-transparent"
        >
          {STATUSES.map((s) => (
            <option key={s} value={s} className="text-black">
              {s}
            </option>
          ))}
        </select>
      ),
    },
    {
      key: "actions",
      label: "",
      render: (r) => (
        <button onClick={() => setDeleteTarget(r)} className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-white/10 text-az-danger">
          <Trash2 size={15} />
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-az-navy dark:text-white">Orders</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Confirmed orders reduce stock automatically
          </p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-1.5 bg-az-orange hover:bg-az-orange-dark text-az-navy font-semibold text-sm px-4 py-2 rounded-md"
        >
          <Plus size={16} /> New Order
        </button>
      </div>

      <DataTable columns={columns} rows={orders} searchKeys={["customer"]} />

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="New Order" wide>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Customer Name</label>
            <input
              required
              value={customer}
              onChange={(e) => setCustomer(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-az-border-dark bg-transparent rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-az-orange"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Items</label>
            {items.map((it, i) => (
              <div key={i} className="flex gap-2 items-center">
                <select
                  value={it.productId}
                  onChange={(e) => updateItem(i, "productId", e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 dark:border-az-border-dark bg-transparent rounded-md text-sm"
                >
                  <option value="">Select product...</option>
                  {products.map((p) => (
                    <option key={p.id} value={p.id} className="text-black">
                      {p.name} ({p.quantity} in stock)
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  min="1"
                  value={it.qty}
                  onChange={(e) => updateItem(i, "qty", e.target.value)}
                  className="w-20 px-3 py-2 border border-gray-300 dark:border-az-border-dark bg-transparent rounded-md text-sm"
                />
                {items.length > 1 && (
                  <button type="button" onClick={() => removeItem(i)} className="text-gray-400 hover:text-az-danger">
                    <X size={16} />
                  </button>
                )}
              </div>
            ))}
            <button type="button" onClick={addItemRow} className="text-sm text-az-link font-medium hover:underline">
              + Add another item
            </button>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 text-sm rounded-md border border-gray-300 dark:border-az-border-dark">
              Cancel
            </button>
            <button type="submit" className="px-4 py-2 text-sm rounded-md bg-az-orange hover:bg-az-orange-dark text-az-navy font-semibold">
              Create Order
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          dispatch(deleteOrderAction(deleteTarget.id));
          showToast("Order deleted", "error");
        }}
        message={`Delete order for "${deleteTarget?.customerName}"?`}
      />
    </div>
  );
}
