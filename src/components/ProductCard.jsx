import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="product-card">
      <Link to={`/category/${product.id}`}>
        <img src={product.image} alt={product.name} />
      </Link>

      <div className="product-card-content">
        <p className="product-category">{product.category}</p>

        <h3>{product.name}</h3>

        <p className="product-price">${product.price.toFixed(2)}</p>

        <button
          onClick={() => {
            addToCart(product);
          }}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
