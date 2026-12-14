import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ProductProvider } from "./context/ProductContext";
import Navbar from "./components/Navbar";
import LandingPage from "./pages/LandingPage";
import ProductListPage from "./pages/ProductListPage";
import ProductDetail from "./pages/ProductDetail";
import AddProductForm from "./pages/AddProductForm";

export default function App() {
  return (
    <ProductProvider>
      <BrowserRouter>
        <div className="app-shell">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/products" element={<ProductListPage />} />
              <Route
                path="/products/:id"
                element={
                  <div className="container">
                    <ProductDetail />
                  </div>
                }
              />
              <Route
                path="/add-product"
                element={
                  <div className="container">
                    <AddProductForm />
                  </div>
                }
              />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </ProductProvider>
  );
}
