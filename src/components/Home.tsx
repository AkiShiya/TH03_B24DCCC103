import React, { useContext, useState } from "react";
import { ProductContext } from "../StateManagement/ProductStore";
import SearchBar from "./SearchBar";
import Filter from "./Filter";
import ProductList from "./ProductList";

const Home = () => {
  const { state } = useContext(ProductContext);
  const [keyword, setKeyword] = useState("");
  const [filtered, setFiltered] = useState(state.products);

  const searched = filtered.filter((p) =>
    p.Name.toLowerCase().includes(keyword.toLowerCase())
  );

  const handleFilter = (cat: string, min: number, max: number) => {
    let list = state.products;
    if (cat) list = list.filter((p) => p.Tag === cat);
    list = list.filter((p) => p.Price >= min && p.Price <= max);
    setFiltered(list);
  };

  return (
    <div>
      <h2>Danh sách sản phẩm</h2>
      <SearchBar keyword={keyword} setKeyword={setKeyword} />
      <Filter onFilter={handleFilter} />
      <ProductList products={searched} />
    </div>
  );
};

export default Home;
