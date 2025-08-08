// src/components/AlertMessage.jsx
import React, { useEffect } from "react";

const AlertMessage = ({ show, message, variant, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 2500);
    return () => clearTimeout(timer);
  }, [onClose]);

  if (!show) return null;

  const alertStyle = {
    position: "fixed",
    top: "15px",
    left: "50%",
    transform: "translateX(-50%)",
    zIndex: 9999,
    backgroundColor: variant === "success" ? "#28a745" : "#dc3545",
    color: "#fff",
    padding: "12px 24px",
    borderRadius: "6px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
    fontWeight: "bold",
  };

  return <div style={alertStyle}>{message}</div>;
};

export default AlertMessage;
