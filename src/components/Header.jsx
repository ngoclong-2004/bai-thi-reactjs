import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

export default function Header() {
  const { cartCount, cartTotal } = useContext(CartContext);

  return (
    <header>
      <div className="top-header">
        <Link to="/" className="logo">
          <span>L</span>
          <strong>LUMINA</strong>
          <span>ATTIRE</span>
        </Link>

        <div className="search-box">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              cx="11"
              cy="11"
              r="7"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="M16 16L21 21"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>

          <input
            type="text"
            placeholder="Search for elegance..."
          />
        </div>

        <div className="header-icons">
          <button className="icon-button">
            <svg
              width="23"
              height="23"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="11"
                cy="11"
                r="7"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M16 16L21 21"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>

          <button className="icon-button">
            <svg
              width="23"
              height="23"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="12"
                cy="8"
                r="4"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M4 21C4 16.58 7.58 13 12 13C16.42 13 20 16.58 20 21"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>

          <button className="icon-button">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M20.84 8.61C20.84 5.95 18.69 4 16.05 4C14.48 4 13.07 4.75 12 5.93C10.93 4.75 9.52 4 7.95 4C5.31 4 3.16 5.95 3.16 8.61C3.16 12.39 6.84 15.5 12 20C17.16 15.5 20.84 12.39 20.84 8.61Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <Link to="/cart" className="cart">
            <svg
              width="25"
              height="25"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M3 4H5L7.4 15.5C7.63 16.64 8.63 17.5 9.8 17.5H18.2C19.37 17.5 20.37 16.64 20.6 15.5L22 8H6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle
                cx="10"
                cy="21"
                r="1.5"
                fill="currentColor"
              />
              <circle
                cx="18"
                cy="21"
                r="1.5"
                fill="currentColor"
              />
            </svg>

            <span>
              ${cartTotal.toFixed(2)}
            </span>

            {cartCount > 0 && (
              <span>
                ({cartCount})
              </span>
            )}
          </Link>
        </div>
      </div>

      <nav className="navbar">
        <Link to="/">HOME</Link>

        <Link to="/category">
          CATEGORY
        </Link>

        <Link to="/about">
          ABOUT
        </Link>

        <Link to="/contact">
          CONTACT
        </Link>
      </nav>
    </header>
  );
}