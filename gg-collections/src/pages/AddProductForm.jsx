import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useProducts } from "../context/ProductContext";

export default function AddProductForm() {
  const { addProduct } = useProducts();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [collection, setCollection] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const newBag = {
      name: name,
      description: description,
      collection: collection,
      price: Number(price),
      stock: Number(stock),
      image:
        "https://unsplash.com",
    };

    addProduct(newBag).then(() => {
      navigate("/products");
    });
  }

  return (
    <div className="admin-panel">
      <form onSubmit={handleSubmit} className="admin-form">
        <label>
          Handbag Name
          <input
            type="text"
            placeholder="Type here"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </label>

        <label>
          Description
          <input
            type="text"
            placeholder="Type here"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </label>

        <label>
          Collection
          <input
            type="text"
            placeholder="Type here"
            value={collection}
            onChange={(e) => setCollection(e.target.value)}
            required
          />
        </label>

        <label>
          Price
          <input
            type="number"
            placeholder="Type here"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
        </label>

        <label>
          Stock
          <input
            type="number"
            placeholder="Type here"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            required
          />
        </label>

        <button type="submit" className="submit-btn">
          Submit
        </button>
      </form>
    </div>
  );
}
