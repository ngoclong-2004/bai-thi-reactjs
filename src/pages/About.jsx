import { Link } from "react-router-dom";

export default function About() {
  return (
    <main className="about-page">
      <section className="about-header">
        <p>OUR STORY</p>

        <h1>ABOUT US</h1>

        <p>
          We believe in creating timeless products
          for modern living.
        </p>
      </section>

      <section className="about-content">
        <h2>TIMELESS STYLE</h2>

        <p>
          Our collection is carefully selected to bring
          simple, modern and comfortable products to
          everyday life.
        </p>

        <p>
          We focus on quality, simple design and
          products that can be used for a long time.
        </p>

        <Link to="/category">
          EXPLORE OUR PRODUCTS
        </Link>
      </section>
    </main>
  );
}