import { createCrudSlice } from "../utils/createCrudSlice";
import { getSuppliersApi, createSupplierApi, updateSupplierApi, deleteSupplierApi } from "../../services/supplierApi";

const mod = createCrudSlice("suppliers", {
  getAll: getSuppliersApi,
  create: createSupplierApi,
  update: updateSupplierApi,
  remove: deleteSupplierApi,
});

export const fetchSuppliers = mod.fetchAll;
export const createSupplier = mod.create;
export const updateSupplier = mod.update;
export const deleteSupplier = mod.remove;
export const { clearError: clearSupplierError } = { clearError: mod.clearError };
export default mod.reducer;
