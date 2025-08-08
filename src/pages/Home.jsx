import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { data } from "../components/data.jsx";
import { CartContext } from "../context/CartContext";
import AlertMessage from "../components/AlertMessage";
import About from "./About";
import "../styles/home.css";

const Home = () => {
  const { addToCart } = useContext(CartContext);
  const [showAlert, setShowAlert] = useState(false);

  const handleBuy = (plant) => {
    addToCart(plant);
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 2000);
  };

  return (
    <>
      <AlertMessage
        show={showAlert}
        message="🌿 Product added to your cart!"
        variant="success"
        onClose={() => setShowAlert(false)}
      />

      <header className="home-hero d-flex align-items-center justify-content-center text-center text-white">
        <div className="overlay"></div>
        <div className="hero-content position-relative z-1">
         <h1 className="display-3 fw-bold fade-in-up">Green Shop</h1>
<p className="lead fade-in-up delay-1">Nature at your doorstep</p>

          <div className="mt-4">
            <Link to="/shop" className="btn btn-success btn-lg me-3">
              Shop Now
            </Link>
            <Link to="/about" className="btn btn-outline-light btn-lg">
              Learn More
            </Link>
          </div>
        </div>
      </header>

      <section className="trending-section py-5">
        <div className="container">
          <h2 className="text-center mb-5 text-success fw-bold">🌿 Trending Plants</h2>
          <div className="row g-4">
            {data.slice(0, 8).map((plant) => (
              <div className="col-6 col-md-4 col-lg-3" key={plant.id}>
                <div className="card border-0 shadow-sm h-100 text-center">
                  <img src={plant.img} className="card-img-top" alt={plant.name} />
                  <div className="card-body">
                    <h5 className="card-title">{plant.name}</h5>
                    <div className="d-flex justify-content-center gap-2">
                      <Link
                        to={`/product/${plant.id}`}
                        className="btn btn-success btn-sm"
                      >
                        View
                      </Link>
                      <button
                        className="btn btn-dark btn-sm"
                        onClick={() => handleBuy(plant)}
                      >
                        Buy
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <About />
    </>
  );
};

export default Home;
