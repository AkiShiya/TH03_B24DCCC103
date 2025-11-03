import React, { useContext } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ProductContext } from "../StateManagement/ProductStore";

const ProductDetail = () => {
  const { state, dispatch } = useContext(ProductContext);
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const product = state.products.find((p) => p.Id === Number(id));

  if (!product) {
    return (
      <div>
        Sản phẩm không tồn tại. <Link to="/">Quay lại</Link>
      </div>
    );
  }

  const handleDelete = () => {
    if (window.confirm("Bạn có chắc muốn xóa sản phẩm này?")) {
      dispatch({ type: "DELETE_PRODUCT", payload: product.Id });
      navigate("/");
    }
  };

  return (
    <div>
      <h2>{product.Name}</h2>
      <p>
        <b>Tag:</b> {product.Tag}
      </p>
      <p>
        <b>Price:</b> {product.Price.toLocaleString()}đ
      </p>
      <p>
        <b>Quanlity:</b> {product.Quanlity}
      </p>
      <p>
        <b>Data:</b> {product.Data}
      </p>

      <button
        onClick={() => navigate(`/edit/${product.Id}`)}
        style={{ marginRight: 10 }}
      >
        Chỉnh sửa
      </button>
      <button
        onClick={handleDelete}
        style={{ background: "red", color: "white" }}
      >
        Xóa sản phẩm
      </button>
      <div style={{ marginTop: 20 }}>
        <Link to="/">Quay lại trang chủ</Link>
      </div>
    </div>
  );
};

export default ProductDetail;
