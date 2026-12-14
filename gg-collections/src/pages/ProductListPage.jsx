import { useId, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { useProducts } from "../context/ProductContext";
import { useProductFilter } from "../hooks/useProductFilter";
import { getProductImageSrc, handleImageError } from "../utils/productImage";

const COLLECTIONS = [
  "Everyday Luxe",
  "Evening Edit",
  "Resort Capsule",
  "Signature Classics",
];

export default function ProductListPage() {
  const { products, loading } = useProducts();
  const {
    searchText,
    setSearchText,
    selectedCollections,
    toggleCollection,
    filteredProducts,
  } = useProductFilter(products);

  const searchId = useId();
  const searchRef = useRef(null);

  useEffect(() => {
    if (searchRef.current) {
      searchRef.current.focus();
    }
  }, []);

  if (loading) {
    return <p className="status-msg">Loading handbags...</p>;
  }

  return (
    <section className="shop-layout">
      <aside className="shop-sidebar">
        <label htmlFor={searchId} className="sr-only">
          Search handbags
        </label>
        <input
          id={searchId}
          ref={searchRef}
          type="search"
          placeholder="Search"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className="pill-search"
        />

        <div className="filter-list">
          {COLLECTIONS.map((col) => (
            <label key={col} className="filter-option">
              <input
                type="checkbox"
                checked={selectedCollections.includes(col)}
                onChange={() => toggleCollection(col)}
              />
              <span>{col}</span>
            </label>
          ))}
        </div>
      </aside>

      <div className="shop-main">
        {filteredProducts.length === 0 ? (
          <p className="status-msg">No handbags found.</p>
        ) : (
          <div className="mockup-grid">
            {filteredProducts.map((bag) => (
              <Link
                key={bag.id}
                to={`/products/${bag.id}`}
                className="mockup-card"
              >
                <img
                  src={getProductImageSrc(bag.image)}
                  alt={bag.name}
                  className="mockup-thumb"
                  onError={handleImageError}
                />
                <h3 className="mockup-name">{bag.name}</h3>
                <p className="mockup-desc">{bag.description}</p>
                <p className="mockup-meta">{bag.collection}</p>
                <p className="mockup-price">KES {bag.price}</p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
