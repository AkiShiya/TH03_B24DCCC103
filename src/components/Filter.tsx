import React, { useState } from "react";

interface Props {
  onFilter: (cat: string, min: number, max: number) => void;
}

const Filter = ({ onFilter }: Props) => {
  const [category, setCategory] = useState("");
  const [min, setMin] = useState<number | undefined>();
  const [max, setMax] = useState<number | undefined>();

  return (
    <div style={{ marginBottom: 20 }}>
      <select onChange={(e) => setCategory(e.target.value)} value={category}>
        <option value="">Tất cả danh mục</option>
        <option value="Điện tử">Điện tử</option>
        <option value="Quần áo">Quần áo</option>
        <option value="Đồ ăn">Đồ ăn</option>
        <option value="Sách">Sách</option>
        <option value="Khác">Khác</option>
      </select>

      <input
        type="number"
        placeholder="Giá min"
        onChange={(e) => setMin(Number(e.target.value))}
        style={{ marginLeft: 10 }}
      />
      <input
        type="number"
        placeholder="Giá max"
        onChange={(e) => setMax(Number(e.target.value))}
        style={{ marginLeft: 10 }}
      />

      <button
        onClick={() => onFilter(category, min || 0, max || Infinity)}
        style={{ marginLeft: 10 }}
      >
        Lọc
      </button>
    </div>
  );
};

export default Filter;
