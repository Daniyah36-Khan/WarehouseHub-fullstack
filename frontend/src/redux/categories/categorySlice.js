import { createCrudSlice } from "../utils/createCrudSlice";
import { getCategoriesApi, createCategoryApi, updateCategoryApi, deleteCategoryApi } from "../../services/categoryApi";

const mod = createCrudSlice("categories", {
  getAll: getCategoriesApi,
  create: createCategoryApi,
  update: updateCategoryApi,
  remove: deleteCategoryApi,
});

export const fetchCategories = mod.fetchAll;
export const createCategory = mod.create;
export const updateCategory = mod.update;
export const deleteCategory = mod.remove;
export const { clearError: clearCategoryError } = { clearError: mod.clearError };
export default mod.reducer;
