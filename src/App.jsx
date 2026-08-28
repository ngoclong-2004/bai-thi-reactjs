import { Route, Routes } from "react-router-dom";

import Header from "./components/Header";

import HomePage from "./pages/HomePage";
import ProductList from "./pages/ProductList";
import Product from "./pages/product";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import About from "./pages/About";
import Contact from "./pages/Contact";

import "./App.css";

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route path="/category" element={<ProductList />} />

        <Route path="/category/:productId" element={<Product />} />

        <Route path="/cart" element={<Cart />} />

        <Route path="/checkout" element={<Checkout />} />

        <Route path="/about" element={<About />} />

        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  );
}

export default App;
