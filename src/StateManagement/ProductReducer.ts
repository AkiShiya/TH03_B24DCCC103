import { Product } from "./Types";
import { ProductAction } from "./ProductActions";
import { initialProducts } from "./Data";

export interface ProductState {
  products: Product[];
}

export const initialState: ProductState = {
  products: initialProducts,
};

export const productReducer = (
  state: ProductState,
  action: ProductAction
): ProductState => {
  switch (action.type) {
    case "ADD_PRODUCT":
      return { products: [...state.products, action.payload] };

    case "UPDATE_PRODUCT":
      return {
        products: state.products.map((p) =>
          p.Id === action.payload.Id ? action.payload : p
        ),
      };

    case "DELETE_PRODUCT":
      return {
        products: state.products.filter((p) => p.Id !== action.payload),
      };

    default:
      return state;
  }
};
