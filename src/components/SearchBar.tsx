import React from "react";

const SearchBar = ({
  keyword,
  setKeyword,
}: {
  keyword: string;
  setKeyword: (v: string) => void;
}) => {
  return (
    <input
      type="text"
      placeholder="Tìm theo tên sản phẩm..."
      value={keyword}
      onChange={(e) => setKeyword(e.target.value)}
      style={{ padding: 8, width: "100%", marginBottom: 20 }}
    />
  );
};

export default SearchBar;
