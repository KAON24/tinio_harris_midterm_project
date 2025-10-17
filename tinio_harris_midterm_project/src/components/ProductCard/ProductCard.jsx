import React from "react";
import "./ProductCard.css";

const ProductCard = ({ name, brand, year, price, image }) => {
  return (
    <div className="product-card">
      <img src={image} alt={name} className="product-img" />

      <div className="name-row">
        <div className="name-brand">
          <h2 className="product-name">{name}</h2>
          <h2 className="product-name">{year}</h2>
          <p className="product-brand">{brand}</p>
        </div>
        <button className="card-btn">+</button>
      </div>

      <p className="product-price">${price.toFixed(2)}</p>
    </div>
  );
};

export default ProductCard;
