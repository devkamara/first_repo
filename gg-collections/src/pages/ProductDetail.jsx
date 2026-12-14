import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useProducts } from "../context/ProductContext";
import { getProductImageSrc, handleImageError } from "../utils/productImage";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, updateProduct } = useProducts();

  const bag = products.find((item) => item.id === id);

  const [name, setName] = useState("");
  const [collection, setCollection] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (bag) {
      setName(bag.name);
      setCollection(bag.collection);
      setPrice(bag.price);
      setStock(bag.stock);
      setDescription(bag.description);
    }
  }, [bag]);

  if (!bag) {
    return <p className="status-msg">Handbag not found.</p>;
  }

  function handleSubmit(e) {
    e.preventDefault();
    updateProduct(id, {
      name: name,
      collection: collection,
      price: Number(price),
      stock: Number(stock),
      description: description,
    }).then(() => {
      setMessage("Handbag updated!");
    });
  }

  return (
    <div>
      <button onClick={() => navigate("/products")} className="btn-secondary">
        Back to Shop
      </button>

      <div className="detail-grid">
        <div className="detail-preview">
          <img
            src={getProductImageSrc(bag.image)}
            alt={bag.name}
            className="detail-img"
            onError={handleImageError}
          />
          <span className="collection-badge">{bag.collection}</span>
          <h2>{bag.name}</h2>
          <p>{bag.description}</p>
        </div>

        <form onSubmit={handleSubmit} className="edit-form">
          <h3>Edit Handbag</h3>

          <label>
            Name
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </label>

          <label>
            Collection
            <input
              value={collection}
              onChange={(e) => setCollection(e.target.value)}
              required
            />
          </label>

          <div className="form-row">
            <label>
              Price (KES)
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
              />
            </label>

            <label>
              Stock
              <input
                type="number"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                required
              />
            </label>
          </div>

          <label>
            Description
            <textarea
              rows="4"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </label>

          <button type="submit" className="btn-primary">
            Save Changes
          </button>

          {message && <p className="success-msg">{message}</p>}
        </form>
      </div>
    </div>
  );
}
