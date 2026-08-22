import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { useData } from "../context/DataContext";
import { useToast } from "../context/ToastContext";
import DataTable from "../components/DataTable";
import Modal from "../components/Modal";
import ConfirmDialog from "../components/ConfirmDialog";
import { Field } from "./Products";
import { fetchSuppliers, createSupplier, updateSupplier, deleteSupplier } from "../redux/suppliers/supplierSlice";
import { selectSuppliers } from "../redux/suppliers/supplierSelectors";

const empty = { name: "", phone: "", email: "" };

export default function Suppliers() {
  const { showToast } = useToast();
  const dispatch = useDispatch();
  const suppliers = useSelector(selectSuppliers);

  useEffect(() => { dispatch(fetchSuppliers()); }, [dispatch]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(empty);
  const [deleteTarget, setDeleteTarget] = useState(null);

  function openAdd() {
    setEditing(null);
    setForm(empty);
    setModalOpen(true);
  }
  function openEdit(s) {
    setEditing(s);
    setForm(s);
    setModalOpen(true);
  }
  function handleSubmit(e) {
    e.preventDefault();
    if (editing) {
      dispatch(updateSupplier({ id: editing.id, payload: form }));
      showToast("Supplier updated");
    } else {
      dispatch(createSupplier(form));
      showToast("Supplier added");
    }
    setModalOpen(false);
  }

  const columns = [
    { key: "name", label: "Supplier" },
    { key: "phone", label: "Phone" },
    { key: "email", label: "Email" },
    {
      key: "actions",
      label: "Actions",
      render: (r) => (
        <div className="flex gap-1.5">
          <button onClick={() => openEdit(r)} className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-white/10 text-az-link">
            <Pencil size={15} />
          </button>
          <button onClick={() => setDeleteTarget(r)} className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-white/10 text-az-danger">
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
          <h1 className="text-xl font-bold text-az-navy dark:text-white">Suppliers</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Manage your supplier network</p>
        </div>
        <button onClick={openAdd} className="flex items-center gap-1.5 bg-az-orange hover:bg-az-orange-dark text-az-navy font-semibold text-sm px-4 py-2 rounded-md">
          <Plus size={16} /> Add Supplier
        </button>
      </div>

      <DataTable columns={columns} rows={suppliers} searchKeys={["name", "email", "phone"]} />

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? "Edit Supplier" : "Add Supplier"}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Field label="Supplier Name" required value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
          <Field label="Phone" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />
          <Field label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 text-sm rounded-md border border-gray-300 dark:border-az-border-dark">
              Cancel
            </button>
            <button type="submit" className="px-4 py-2 text-sm rounded-md bg-az-orange hover:bg-az-orange-dark text-az-navy font-semibold">
              {editing ? "Save" : "Add"}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          dispatch(deleteSupplier(deleteTarget.id));
          showToast("Supplier deleted", "error");
        }}
        message={`Delete "${deleteTarget?.name}"?`}
      />
    </div>
  );
}
