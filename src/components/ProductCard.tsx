import React from "react";
import { Link } from "react-router-dom";
import { Product } from "../StateManagement/Types";

const ProductCard = ({ product }: { product: Product }) => {
  return (
    <div className="card">
      <h3>{product.Name}</h3>
      <p>Tag: {product.Tag}</p>
      <p>Price: {product.Price.toLocaleString()}đ</p>
      <p>Quanlity: {product.Quanlity}</p>
      <Link to={`/products/${product.Id}`}>Xem chi tiết</Link>
    </div>
  );
};

export default ProductCard;
