import { createContext, useContext, useState, useEffect } from "react";

const ProductContext = createContext();

export function ProductProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:3001/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setLoading(false);
      });
  }, []);

  function addProduct(newBag) {
    return fetch("http://localhost:3001/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newBag),
    })
      .then((res) => res.json())
      .then((savedBag) => {
        setProducts([...products, savedBag]);
      });
  }

  function updateProduct(id, updatedData) {
    return fetch(`http://localhost:3001/products/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedData),
    })
      .then((res) => res.json())
      .then((updatedBag) => {
        const updatedList = products.map((bag) =>
          bag.id === id ? updatedBag : bag
        );
        setProducts(updatedList);
      });
  }

  return (
    <ProductContext.Provider
      value={{ products, loading, addProduct, updateProduct }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  return useContext(ProductContext);
}
