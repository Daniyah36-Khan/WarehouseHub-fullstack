import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { useData } from "../context/DataContext";
import { useToast } from "../context/ToastContext";
import DataTable from "../components/DataTable";
import Modal from "../components/Modal";
import ConfirmDialog from "../components/ConfirmDialog";
import { Field } from "./Products";
import { fetchCategories, createCategory, updateCategory, deleteCategory } from "../redux/categories/categorySlice";
import { selectCategories } from "../redux/categories/categorySelectors";
import { fetchProducts } from "../redux/products/productActions";
import { selectProducts } from "../redux/products/productSelectors";

export default function Categories() {
  const { showToast } = useToast();
  const dispatch = useDispatch();
  const categories = useSelector(selectCategories);
  const products = useSelector(selectProducts);

  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(fetchProducts());
  }, [dispatch]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [name, setName] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);

  function openAdd() {
    setEditing(null);
    setName("");
    setModalOpen(true);
  }
  function openEdit(c) {
    setEditing(c);
    setName(c.name);
    setModalOpen(true);
  }
  function handleSubmit(e) {
    e.preventDefault();
    if (editing) {
      dispatch(updateCategory({ id: editing.id, payload: { name } }));
      showToast("Category updated");
    } else {
      dispatch(createCategory({ name }));
      showToast("Category added");
    }
    setModalOpen(false);
  }

  const columns = [
    { key: "name", label: "Category Name" },
    {
      key: "count",
      label: "Products",
      render: (r) => products.filter((p) => p.categoryId === r.id).length,
    },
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
          <h1 className="text-xl font-bold text-az-navy dark:text-white">Categories</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Organize your products</p>
        </div>
        <button onClick={openAdd} className="flex items-center gap-1.5 bg-az-orange hover:bg-az-orange-dark text-az-navy font-semibold text-sm px-4 py-2 rounded-md">
          <Plus size={16} /> Add Category
        </button>
      </div>

      <DataTable columns={columns} rows={categories} searchKeys={["name"]} />

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? "Edit Category" : "Add Category"}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Field label="Category Name" required value={name} onChange={setName} />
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
          dispatch(deleteCategory(deleteTarget.id));
          showToast("Category deleted", "error");
        }}
        message={`Delete "${deleteTarget?.name}"?`}
      />
    </div>
  );
}
