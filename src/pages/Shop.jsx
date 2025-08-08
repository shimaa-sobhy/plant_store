import React, { useState } from "react";
import { data } from "../components/data";
import ShopItem from "../pages/ShopItem";
import AlertMessage from "../components/AlertMessage";

function Shop() {
  const [showAlert, setShowAlert] = useState(false);

  return (
    <div className="container my-5 d-flex flex-wrap justify-content-center">
      {data.map((product) => (
        <ShopItem
          key={product.id}
          product={product}
          onAdd={() => {
            setShowAlert(true);
            setTimeout(() => setShowAlert(false), 2000);
          }}
        />
      ))}

      <AlertMessage
        show={showAlert}
        message="🌿 Product added to your cart!"
        onClose={() => setShowAlert(false)}
      />
    </div>
  );
}

export default Shop;
