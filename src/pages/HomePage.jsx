import { Link } from "react-router-dom";
import { products } from "../store/data";
import ProductCard from "../components/ProductCard";

export default function HomePage() {
  return (
    <div>
      <section className="hero">
        <div className="hero-content">
          <p>TIMELESS STYLE</p>

          <h1>
            ELEVATE
            <br />
            YOUR EVERYDAY
          </h1>

          <p>
            Discover refined essentials designed for
            <br />
            modern living.
          </p>

          <Link to="/category">SHOP COLLECTION</Link>
        </div>
      </section>

      <section className="featured-products">
        <div className="section-title">
          <p>CURATED FOR YOU</p>

          <h2>FEATURED COLLECTION</h2>

          <p>Handpicked pieces that define modern elegance.</p>
        </div>

        <div className="product-list">
          {products.slice(0, 4).map((product) => {
            return <ProductCard key={product.id} product={product} />;
          })}
        </div>

        <div className="view-all">
          <Link to="/category">VIEW ALL PRODUCTS</Link>
        </div>
      </section>
    </div>
  );
}
