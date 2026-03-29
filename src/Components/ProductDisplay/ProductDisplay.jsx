import React, { useContext } from "react";
import "./ProductDisplay.css";
import star_icon from "../../Assets/star_icon.png";
import star_dull_icon from "../../Assets/star_dull_icon.png";
import { ShopContext } from "../../Context/ShopContext";
import { Link } from "react-router-dom";
import cart_icon from "../../Assets/Cart_icon.png";

export const ProductDisplay = ({ Product }) => {
  const { addToCart } = useContext(ShopContext);

  return (
    <>
      
      <div className="productdisplay">
        {/* Left Section - Images */}
        <div className="productdisplay-left">
          <div className="productdisplay-img-list">
            <img src={Product.image} alt={Product.name} />
            <img src={Product.image} alt={Product.name} />
            <img src={Product.image} alt={Product.name} />
            <img src={Product.image} alt={Product.name} />
          </div>

          <div className="productdisplay-img">
            <img
              className="productdisplay-main-img"
              src={Product.image}
              alt={Product.name}
            />
          </div>
        </div>

        {/* Right Section - Details */}
        <div className="productdisplay-right">
          <h1>{Product.name}</h1>

          {/* Ratings */}
          <div className="productdisplay-right-stars">
            <img src={star_icon} alt="star" />
            <img src={star_icon} alt="star" />
            <img src={star_icon} alt="star" />
            <img src={star_icon} alt="star" />
            <img src={star_dull_icon} alt="star" />
            <p>(122)</p>
          </div>

          {/* Prices */}
          <div className="productdisplay-right-prices">
            <div className="productdisplay-right-price-old">
              ${Product.old_price}
            </div>
            <div className="productdisplay-right-price-new">
              ${Product.new_price}
            </div>
          </div>

          {/* Description */}
          <div className="productdisplay-right-description">
            A lightweight, usually knitted, pullover shirt, close-fitting and
            with a round neckline and short sleeves.
          </div>

          {/* Sizes */}
          <div className="productdisplay-right-size">
            <h1>Select Size</h1>
            <div className="productdisplay-right-sizes">
              <div>S</div>
              <div>M</div>
              <div>L</div>
              <div>XL</div>
              <div>XXL</div>
            </div>
          </div>

          {/* Add to Cart */}
          <button onClick={() => addToCart(Product.id)}>ADD TO CART</button>

          {/* Categories and Tags */}
          <p className="productdisplay-right-category">
            <span>Category:</span> Women, T-Shirt, Crop Top
          </p>
          <p className="productdisplay-right-category">
            <span>Tags:</span> Modern, Latest
          </p>
        </div>
      </div>
    </>
  );
};
