import React, { createContext, useReducer, ReactNode } from "react";
import { productReducer, initialState, ProductState } from "./ProductReducer";
import { ProductAction } from "./ProductActions";

interface ProductContextType {
  state: ProductState;
  dispatch: React.Dispatch<ProductAction>;
}

export const ProductContext = createContext<ProductContextType>({
  state: initialState,
  dispatch: () => {},
});

export const ProductProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(productReducer, initialState);

  return (
    <ProductContext.Provider value={{ state, dispatch }}>
      {children}
    </ProductContext.Provider>
  );
};
