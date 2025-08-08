import React, { useContext, useState } from "react";
import { useParams } from "react-router-dom";
import { data } from "../components/data";
import { CartContext } from "../context/CartContext";
import AlertMessage from "../components/AlertMessage";

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);
  const [showAlert, setShowAlert] = useState(false);

  const product = data.find((item) => item.id === parseInt(id));

  const handleAdd = () => {
    addToCart(product);
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 2000); // يغلق التنبيه بعد ثانيتين
  };

  if (!product) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <h2 className="text-danger">Product not found</h2>
      </div>
    );
  }

  return (
    <>
      <AlertMessage
        show={showAlert}
        message="Added to cart"
        variant="success"
        onClose={() => setShowAlert(false)}
      />

      <div className="container py-5">
        <div className="row justify-content-center">
          <div
            className="d-flex flex-column flex-md-row align-items-center gap-4"
            style={{
              maxWidth: "900px",
              width: "100%",
            }}
          >
            {/* Image Section */}
            <div className="col-md-6 d-flex justify-content-center mt-4">
              <img
                src={product.img}
                alt={product.name}
                className="img-fluid rounded"
                style={{
                  maxWidth: "100%",
                  maxHeight: "400px",
                  objectFit: "cover",
                }}
              />
            </div>

            {/* Text Section */}
            <div className="col-md-6 px-3 px-md-4 py-3 d-flex flex-column">
              <h2 className="fw-semibold mb-3 text-white">
                {product.name}
              </h2>
              <p className="mb-4 text-light" style={{ fontWeight: "300" }}>
                Add a touch of nature and elegance to your home with this beautiful plant.
              </p>
              <button
                className="btn btn-dark px-4 py-2"
                onClick={handleAdd}
                style={{
                  borderRadius: "6px",
                  fontWeight: "500",
                  fontSize: "1rem",
                }}
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductDetails;
