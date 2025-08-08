import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

const ShopItem = ({ product, onAdd }) => {
  const { addToCart } = useContext(CartContext);

  const handleAddToCart = () => {
    addToCart(product);
    if (onAdd) onAdd(); // لو موجودة نفذها
  };

  return (
    <div
      style={{
        width: "270px",
        margin: "20px",
        padding: "18px",
        borderRadius: "16px",
        background: "#ffffff",
        boxShadow: "0 8px 24px rgba(0, 0, 0, 0.1)",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        textAlign: "center",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-5px)";
        e.currentTarget.style.boxShadow = "0 12px 32px rgba(0, 0, 0, 0.15)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 8px 24px rgba(0, 0, 0, 0.1)";
      }}
    >
      <img
        src={product.img}
        alt={product.name}
        style={{
          width: "100%",
          height: "200px",
          objectFit: "cover",
          borderRadius: "12px",
          marginBottom: "15px",
        }}
      />
      <h4 style={{ fontSize: "18px", fontWeight: "600", color: "#333" }}>{product.name}</h4>
      <p style={{ fontSize: "16px", color: "#888", margin: "8px 0 16px" }}>
        {product.price} EGP
      </p>

      <div style={{ display: "flex", justifyContent: "center", gap: "10px" }}>
        <button
          onClick={handleAddToCart}
          onMouseEnter={(e) => (e.target.style.background = "#1c1c1c")}
          onMouseLeave={(e) => (e.target.style.background = "#222")}
          style={{
            background: "#222",
            color: "#fff",
            border: "none",
            padding: "10px 14px",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "14px",
            transition: "background 0.3s ease",
          }}
        >
          Add to Cart
        </button>

        <Link
          to={`/product/${product.id}`}
          style={{
            background: "#02ac2d",
            color: "#fff",
            border: "none",
            padding: "10px 14px",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "14px",
            textDecoration: "none",
            display: "inline-block",
            textAlign: "center",
          }}
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default ShopItem;
