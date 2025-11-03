import React, { useState, useContext, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ProductContext } from "../StateManagement/ProductStore";

const EditProduct = () => {
  const { state, dispatch } = useContext(ProductContext);
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const product = state.products.find((p) => p.Id === Number(id));

  const [name, setName] = useState("");
  const [tag, setTag] = useState("");
  const [price, setPrice] = useState<number | "">("");
  const [quanlity, setQuanlity] = useState<number | "">("");
  const [data, setData] = useState("");
  const [errors, setErrors] = useState<any>({});

  useEffect(() => {
    if (product) {
      setName(product.Name);
      setTag(product.Tag);
      setPrice(product.Price);
      setQuanlity(product.Quanlity);
      setData(product.Data);
    }
  }, [product]);

  if (!product) return <div>Sản phẩm không tồn tại</div>;

  const validate = () => {
    const newErrors: any = {};
    if (!name || name.length < 3) newErrors.name = "Name tối thiểu 3 ký tự";
    if (!tag) newErrors.tag = "Vui lòng chọn Tag";
    if (price === "" || price <= 0) newErrors.price = "Price phải là số dương";
    if (quanlity === "" || quanlity < 0 || !Number.isInteger(quanlity))
      newErrors.quanlity = "Quanlity phải là số nguyên dương";
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    dispatch({
      type: "UPDATE_PRODUCT",
      payload: {
        Id: product.Id,
        Name: name,
        Tag: tag,
        Price: Number(price),
        Quanlity: Number(quanlity),
        Data: data,
      },
    });

    navigate(`/products/${product.Id}`);
  };

  return (
    <div>
      <h2>Edit Product</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label>
          <br />
          <input value={name} onChange={(e) => setName(e.target.value)} />
          {errors.name && <div style={{ color: "red" }}>{errors.name}</div>}
        </div>

        <div>
          <label>Tag:</label>
          <br />
          <select value={tag} onChange={(e) => setTag(e.target.value)}>
            <option value="">--Chọn--</option>
            <option value="Điện tử">Điện tử</option>
            <option value="Quần áo">Quần áo</option>
            <option value="Đồ ăn">Đồ ăn</option>
            <option value="Sách">Sách</option>
            <option value="Khác">Khác</option>
          </select>
          {errors.tag && <div style={{ color: "red" }}>{errors.tag}</div>}
        </div>

        <div>
          <label>Price:</label>
          <br />
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
          />
          {errors.price && <div style={{ color: "red" }}>{errors.price}</div>}
        </div>

        <div>
          <label>Quanlity:</label>
          <br />
          <input
            type="number"
            value={quanlity}
            onChange={(e) => setQuanlity(Number(e.target.value))}
          />
          {errors.quanlity && (
            <div style={{ color: "red" }}>{errors.quanlity}</div>
          )}
        </div>

        <div>
          <label>Data:</label>
          <br />
          <textarea value={data} onChange={(e) => setData(e.target.value)} />
        </div>

        <button type="submit" style={{ marginTop: 10 }}>
          Update Product
        </button>
      </form>
    </div>
  );
};

export default EditProduct;
