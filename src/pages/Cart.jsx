import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import AlertMessage from "../components/AlertMessage";
import { FaTrash, FaPlus, FaMinus } from "react-icons/fa"; // أيقونات احترافية

const Cart = () => {
  const { cartItems, removeFromCart, increaseQty, decreaseQty } = useContext(CartContext);
  const [alert, setAlert] = useState({ show: false, message: "", variant: "" });

  const handleRemove = (id, name) => {
    removeFromCart(id);
    setAlert({ show: true, message: `${name} removed from cart`, variant: "danger" });
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + item.quantity * item.price, 0);

  return (
    <div className="container my-5">
      <AlertMessage
        show={alert.show}
        message={alert.message}
        variant={alert.variant}
        onClose={() => setAlert({ ...alert, show: false })}
      />

      <h2
        className="mb-4 text-white text-center"
        style={{ marginTop: "80px", marginBottom: "20px" }}
      >
        Your Cart
      </h2>

      {cartItems.length === 0 ? (
        <p className="text-center text-white">Your cart is empty.</p>
      ) : (
        <div className="row justify-content-center">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="col-md-6 mb-4"
              style={{
                background: "rgba(255,255,255,0.1)",
                borderRadius: "15px",
                padding: "20px",
                boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
                color: "white",
              }}
            >
              <div className="d-flex align-items-center justify-content-between">
                {/* صورة وبيانات المنتج */}
                <div className="d-flex align-items-center">
                  <img
                    src={item.img}
                    alt={item.name}
                    style={{
                      width: "80px",
                      height: "80px",
                      borderRadius: "12px",
                      marginRight: "15px",
                      objectFit: "cover",
                    }}
                  />
                  <div>
                    <h5 className="mb-1">{item.name}</h5>
                    <p className="mb-1">Quantity: {item.quantity}</p>
                    <p className="mb-1">Price: ${item.price * item.quantity}</p>
                  </div>
                </div>

                {/* أزرار التحكم */}
                <div className="text-end d-flex align-items-center gap-2">
                  <button
                    className="btn btn-sm rounded-circle btn-outline-light"
                    style={{ width: "35px", height: "35px" }}
                    onClick={() => decreaseQty(item.id)}
                  >
                    <FaMinus size={12} />
                  </button>

                  <button
                    className="btn btn-sm rounded-circle btn-outline-light"
                    style={{ width: "35px", height: "35px" }}
                    onClick={() => increaseQty(item.id)}
                  >
                    <FaPlus size={12} />
                  </button>

                  <button
                    className="btn btn-sm rounded-circle btn-danger"
                    style={{ width: "35px", height: "35px" }}
                    onClick={() => handleRemove(item.id, item.name)}
                  >
                    <FaTrash size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}

          {/* الإجمالي */}
          <div className="col-md-6 mt-4 text-center text-white">
            <h5>Total Items: {totalItems}</h5>
            <h5>Total Price: ${totalPrice}</h5>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
