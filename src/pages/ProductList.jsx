import { useContext, useState } from "react";
import { Link } from "react-router-dom";

import { products } from "../store/data";
import ProductCard from "../components/ProductCard";
import { CartContext } from "../context/CartContext";

export default function ProductList() {
  const { cartCount, cartTotal } = useContext(CartContext);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    "Outerwear",
    "T-Shirts",
    "Footwear",
    "Bottoms",
    "Shirts",
    "Knitwear",
  ];

  const filteredProducts = products.filter((product) => {
    const matchSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "All" ||
      product.category === category;

    return matchSearch && matchCategory;
  });

  return (
    <main className="products-page">

      <div className="products-header">
        <p>OUR COLLECTION</p>

        <h1>ALL PRODUCTS</h1>

        <p>
          Discover our complete collection of timeless essentials.
        </p>
      </div>

      <div className="products-layout">

        <aside className="products-sidebar">

          <h3>CATEGORIES</h3>

          <div className="category-list">

            {categories.map((item) => {
              return (
                <button
                  key={item}
                  className={
                    category === item
                      ? "category-active"
                      : ""
                  }
                  onClick={() => {
                    setCategory(item);
                  }}
                >
                  {item}
                </button>
              );
            })}

          </div>

          <div className="category-cart">

            <h2>Your Cart</h2>

            <div className="cart-info">

              <div>
                <span>Items:</span>

                <strong>
                  {cartCount}
                </strong>
              </div>

              <div>
                <span>Total:</span>

                <strong>
                  ${cartTotal.toFixed(2)}
                </strong>
              </div>

            </div>

            <Link
              to="/checkout"
              className="checkout-button"
            >
              Proceed to Checkout
            </Link>

          </div>

        </aside>

        <section className="products-content">

          <div className="product-controls">

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
              }}
            />

            <select
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
              }}
            >
              {categories.map((item) => {
                return (
                  <option
                    key={item}
                    value={item}
                  >
                    {item}
                  </option>
                );
              })}
            </select>

          </div>

          <div className="product-list">

            {filteredProducts.map((product) => {
              return (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              );
            })}

          </div>

          {filteredProducts.length === 0 && (
            <p className="no-products">
              No products found.
            </p>
          )}

        </section>

      </div>

    </main>
  );
}