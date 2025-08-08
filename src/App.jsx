// src/App.jsx
import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Nav from "./components/Nav";
import Footer from "./components/Footer";
import { CartProvider } from "./context/CartContext.jsx";
import AlertMessage from "./components/AlertMessage";

import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

import Login from "./components/Login";
import Register from "./components/Register";

import "./styles/navbar.css";
import "./styles/footer.css";
import backgroundImage from './assets/3.jpg';

function App() {
  const [alert, setAlert] = useState({ show: false, message: "", variant: "success" });

  const showAlert = (message, variant = "success") => {
    setAlert({ show: true, message, variant });
    setTimeout(() => {
      setAlert({ show: false, message: "", variant: "success" });
    }, 2500);
  };

  return (
    <div
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '100vh',
        width: '100%',
        overflowX: 'hidden',
        margin: 0,
        padding: 0,
      }}
    >
      <CartProvider>
        <BrowserRouter>
          <Nav />
          <AlertMessage
            show={alert.show}
            message={alert.message}
            variant={alert.variant}
          />
          <div className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/product/:id" element={<ProductDetails showAlert={showAlert} />} />
              <Route path="/cart" element={<Cart showAlert={showAlert} />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
          <Footer />
        </BrowserRouter>
      </CartProvider>
    </div>
  );
}

export default App;
