import React from "react";
import { Link } from "react-router-dom";
import { FaSeedling } from "react-icons/fa"; // أيقونة النباتات

function NotFound() {
  return (
    <div style={styles.container}>
      <FaSeedling style={styles.icon} />
      <h1 style={styles.title}>Page Not Found</h1>
      <p style={styles.text}>
        Oops! The page you're looking for doesn't exist.
      </p>
      <Link to="/" style={styles.button}>
        Go Home
      </Link>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    padding: "50px",
    backgroundColor: "#ffffff",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
  icon: {
    fontSize: "60px",
    color: "#2e7d32",
    marginBottom: "15px",
  },
  title: {
    fontSize: "28px",
    fontWeight: "bold",
    color: "#2e7d32",
    marginBottom: "10px",
  },
  text: {
    fontSize: "16px",
    color: "#555",
    marginBottom: "20px",
  },
  button: {
    display: "inline-block",
    padding: "10px 20px",
    backgroundColor: "#2e7d32",
    color: "white",
    borderRadius: "5px",
    textDecoration: "none",
    fontWeight: "500",
    transition: "0.3s",
  },
};

export default NotFound;
