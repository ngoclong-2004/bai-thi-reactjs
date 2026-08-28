import { useContext } from "react";
import { Link, useParams } from "react-router-dom";
import { products } from "../store/data";
import { CartContext } from "../context/CartContext";

export default function Product() {
  const { productId } = useParams();

  const { addToCart } = useContext(CartContext);

  const product = products.find((item) => {
    return item.id === Number(productId);
  });

  if (!product) {
    return (
      <div>
        <h2>Product not found</h2>

        <Link to="/category">
          Back to products
        </Link>
      </div>
    );
  }

  return (
    <main className="product-detail">
      <div className="product-detail-image">
        <img
          src={product.image}
          alt={product.name}
        />
      </div>

      <div className="product-detail-content">
        <p>{product.category}</p>

        <h1>{product.name}</h1>

        <h2>
          ${product.price.toFixed(2)}
        </h2>

        <p>{product.description}</p>

        <p>
          Sold: {product.salesCount}
        </p>

        <button
          onClick={() => {
            addToCart(product);
          }}
        >
          ADD TO CART
        </button>

        <Link to="/category">
          BACK TO PRODUCTS
        </Link>
      </div>
    </main>
  );
}