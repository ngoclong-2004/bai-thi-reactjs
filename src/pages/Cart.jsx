import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

export default function Cart() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    cartTotal,
  } = useContext(CartContext);

  return (
    <main className="cart-page">
      <h1>YOUR CART</h1>

      {cartItems.length === 0 ? (
        <div>
          <p>Your cart is empty.</p>

          <Link to="/category">
            CONTINUE SHOPPING
          </Link>
        </div>
      ) : (
        <div>
          {cartItems.map((item) => {
            return (
              <div
                className="cart-item"
                key={item.id}
              >
                <img
                  src={item.image}
                  alt={item.name}
                />

                <div>
                  <h3>{item.name}</h3>

                  <p>
                    ${item.price.toFixed(2)}
                  </p>

                  <div>
                    <button
                      onClick={() => {
                        if (item.quantity > 1) {
                          updateQuantity(
                            item.id,
                            item.quantity - 1,
                          );
                        }
                      }}
                    >
                      -
                    </button>

                    <span>
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => {
                        updateQuantity(
                          item.id,
                          item.quantity + 1,
                        );
                      }}
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => {
                      removeFromCart(item.id);
                    }}
                  >
                    REMOVE
                  </button>
                </div>
              </div>
            );
          })}

          <div className="cart-summary">
            <h2>
              Total: ${cartTotal.toFixed(2)}
            </h2>

            <Link to="/checkout">
              CHECKOUT
            </Link>
          </div>
        </div>
      )}
    </main>
  );
}