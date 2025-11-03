import { Product } from "./Types";

export type ProductAction =
  | { type: "ADD_PRODUCT"; payload: Product }
  | { type: "UPDATE_PRODUCT"; payload: Product }
  | { type: "DELETE_PRODUCT"; payload: number };

export const addProduct = (product: Product): ProductAction => ({
  type: "ADD_PRODUCT",
  payload: product,
});

export const updateProduct = (product: Product): ProductAction => ({
  type: "UPDATE_PRODUCT",
  payload: product,
});

export const deleteProduct = (Id: number): ProductAction => ({
  type: "DELETE_PRODUCT",
  payload: Id,
});
