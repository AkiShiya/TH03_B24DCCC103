import React, { useState } from "react";
import ProductCard from "./ProductCard";

const ProductList = ({ products }: { products: any[] }) => {
  const [page, setPage] = useState(1);
  const perPage = 6;
  const totalPages = Math.ceil(products.length / perPage);

  const startIndex = (page - 1) * perPage;
  const currentProducts = products.slice(startIndex, startIndex + perPage);

  return (
    <div>
      <div className="grid">
        {currentProducts.map((p) => (
          <ProductCard key={p.Id} product={p} />
        ))}
      </div>

      <div style={{ marginTop: 20 }}>
        <button
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
          disabled={page === 1}
        >
          Prev
        </button>
        <span style={{ margin: "0 10px" }}>
          Trang {page}/{totalPages}
        </span>
        <button
          onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
          disabled={page === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default ProductList;
