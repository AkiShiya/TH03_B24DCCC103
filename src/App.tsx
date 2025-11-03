import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { ProductProvider } from "./StateManagement/ProductStore";
import Home from "./components/Home";
import AddProduct from "./components/AddProduct";
import EditProduct from "./components/EditProduct";
import ProductDetail from "./components/ProductDetail";

function App() {
  return (
    <ProductProvider>
      <Router>
        <header>
          <Link to="/" style={{ marginRight: 10 }}>
            Trang chủ
          </Link>
          <Link to="/add">Thêm sản phẩm</Link>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/add" element={<AddProduct />} />
            <Route path="/edit/:id" element={<EditProduct />} />
          </Routes>
        </main>
      </Router>
    </ProductProvider>
  );
}

export default App;
