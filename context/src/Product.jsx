import React, { useContext, useEffect, useState } from "react";
import { LazyLoadImage } from "react-lazy-load-image-component";
import { Link } from "react-router-dom";
import { AppContext } from "./context/Ucontext";
import useTheme from "./useTheme";
import useView from "./useView";
import "./css/product.css";

const Product = () => {
  const { products, loading, error, fetchProducts, cartItems, toggleCart } =
    useContext(AppContext);

  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const { theme, toggleTheme } = useTheme();
  const { view, toggleView } = useView();
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    setData(products);
  }, [products]);

  const filteredData = data.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase()),
  );

  const low = () => {
    const sortedData = [...data].sort((a, b) => a.price - b.price);
    setData(sortedData);
  };

  const high = () => {
    const sortedData = [...data].sort((a, b) => b.price - a.price);
    setData(sortedData);
  };

  const isInCart = (id) => {
    return cartItems.some((item) => item.id === id);
  };

  if (loading) {
    return <h1 className="loading">Loading...</h1>;
  }

  if (error) {
    return <h1 className="error">Error: {error}</h1>;
  }

  return (
    <div>
      <div className="product-header">
        <input
          type="text"
          placeholder="search item"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />

        <div className="header-buttons">
          <button onClick={low} className="header-btn">
            LOW TO HIGH
          </button>

          <button onClick={high} className="header-btn">
            HIGH TO LOW
          </button>

          <button onClick={toggleTheme} className="header-btn">
            {theme === "light" ? "Dark Theme" : "Light Theme"}
          </button>

          <button onClick={toggleView} className="header-btn">
            {view === "card" ? "Table View" : "Card View"}
          </button>

          <Link to="/cart" className="cart-link">
            🛒 Cart
            {cartItems.length > 0 && (
              <span className="cart-count">{cartItems.length}</span>
            )}
          </Link>
        </div>
      </div>

      <div className="product-container">
        {view === "card" ? (
          filteredData.map((item) => (
            <div key={item.id} className="product-card">
              <h2>{item.title.slice(0, 20)}...</h2>
              <p>{item.description.slice(0, 30)}...</p>
              <p>Price: ${item.price}</p>

              <LazyLoadImage src={item.image} className="product-image" />

              <p>Category: {item.category}</p>
              <p>Rate : {item.rating.rate}</p>
              <p>Count : {item.rating.count}</p>

              <div className="card-buttons">
                <button
                  className={`cart-btn ${isInCart(item.id) ? "remove" : "add"}`}
                  onClick={() => toggleCart(item)}
                >
                  {isInCart(item.id) ? "Remove from Cart" : "Add to Cart"}
                </button>

                <button
                  className="detail-btn"
                  onClick={() => setSelectedProduct(item)}
                >
                  View Detail
                </button>
              </div>
            </div>
          ))
        ) : (
          <table className="product-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Description</th>
                <th>Price</th>
                <th>Category</th>
                <th>Rating</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredData.map((item) => (
                <tr key={item.id}>
                  <td>{item.title.slice(0, 20)}...</td>
                  <td>{item.description.slice(0, 50)}...</td>
                  <td>${item.price}</td>
                  <td>{item.category}</td>
                  <td>
                    {item.rating.rate} ({item.rating.count})
                  </td>
                  <td>
                    <button
                      className={`cart-btn ${
                        isInCart(item.id) ? "remove" : "add"
                      }`}
                      onClick={() => toggleCart(item)}
                    >
                      {isInCart(item.id) ? "Remove from Cart" : "Add to Cart"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {selectedProduct && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h2>{selectedProduct.title.slice(0, 20)}...</h2>

            <img
              src={selectedProduct.image}
              width="200"
              height="200"
              style={{ objectFit: "contain" }}
              alt=""
            />

            <p>{selectedProduct.description.slice(0, 50)}...</p>
            <p>Price: ${selectedProduct.price}</p>
            <p>Category: {selectedProduct.category}</p>
            <p>Rating: {selectedProduct.rating.rate}</p>

            <button
              className="modal-close"
              onClick={() => setSelectedProduct(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Product;
