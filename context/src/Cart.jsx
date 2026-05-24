import React, { useContext } from "react";
import { LazyLoadImage } from "react-lazy-load-image-component";
import { AppContext } from "./context/Ucontext";
import "./css/cart.css";

const Cart = () => {
  const { cartItems, removeItem, totalPrice } = useContext(AppContext);

  return (
    <div>
      {cartItems.length === 0 ? (
        <h1 className="cart-empty">Your cart is empty</h1>
      ) : (
        <>
          <div className="cart-container">
            {cartItems.map((item) => (
              <div key={item.id} className="cart-card">
                <h2>{item.title.slice(0, 20)}...</h2>

                <LazyLoadImage src={item.image} className="cart-image" />

                <p>Price: ${item.price}</p>

                <button
                  onClick={() => removeItem(item.id)}
                  className="remove-btn"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <h2 className="total-price">Total Price: ${totalPrice}</h2>
        </>
      )}
    </div>
  );
};

export default Cart;
