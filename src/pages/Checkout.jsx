import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

export default function Checkout() {
  const { cartItems, cartTotal } = useContext(CartContext);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Order placed successfully!");

    setName("");
    setPhone("");
    setAddress("");
  };

  if (cartItems.length === 0) {
    return (
      <main>
        <h1>CHECKOUT</h1>

        <p>Your cart is empty.</p>

        <Link to="/category">
          CONTINUE SHOPPING
        </Link>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <h1>CHECKOUT</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Full Name</label>

          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
            }}
            required
          />
        </div>

        <div>
          <label>Phone Number</label>

          <input
            type="number"
            value={phone}
            onChange={(e) => {
              setPhone(Number(e.target.value));
            }}
            required
          />
        </div>

        <div>
          <label>Address</label>

          <input
            type="text"
            value={address}
            onChange={(e) => {
              setAddress(e.target.value);
            }}
            required
          />
        </div>

        <div>
          <h2>
            Total: ${cartTotal.toFixed(2)}
          </h2>

          <button type="submit">
            PLACE ORDER
          </button>
        </div>
      </form>
    </main>
  );
}