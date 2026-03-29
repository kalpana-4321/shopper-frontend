import React, { useContext } from 'react';
import './CartItems.css';
import { ShopContext } from '../../Context/ShopContext';
import remove_icon from '../../Assets/cart_cross_icon.png';
import { useNavigate } from 'react-router-dom';

const CartItems = () => {
  const { all_product, cartItems, removeFromCart } = useContext(ShopContext);
  const navigate = useNavigate();

  const subtotal = all_product.reduce((sum, item) => {
    return sum + (cartItems[item.id] || 0) * item.new_price;
  }, 0);

  return (
    <div className='cartitems'>
      <div className="cartitems-container">
        <div className="cartitems-format-main header-row">
          <p>Products</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <hr />
        {all_product.map((e) => {
          if (cartItems[e.id] > 0) {
            return (
              <div key={e.id}>
                <div className='cartitems-format-main cartitems-format'>
                  <img src={e.image} alt={e.name} className='carticon-product-icon' />
                  <p className="product-title">{e.name}</p>
                  <p className="price-tag">${e.new_price}</p>
                  <button className='cartitems-quantity'>{cartItems[e.id]}</button>
                  <p className="total-tag">${(e.new_price * cartItems[e.id]).toFixed(2)}</p>
                  <div className="remove-icon-container">
                    <img 
                      src={remove_icon} 
                      className='cartitems-remove-icon' 
                      onClick={() => removeFromCart(e.id)} 
                      alt="remove" 
                    />
                  </div>
                </div>
                <hr />
              </div>
            );
          }
          return null;
        })}
      </div>

      <div className="cartitems-down">
        <div className="cartitems-total">
          <h1>Cart Totals</h1>
          <div className="total-box">
            <div className="cartitems-total-item">
              <p>Subtotal</p>
              <p>${subtotal.toFixed(2)}</p>
            </div>
            <hr />
            <div className="cartitems-total-item">
              <p>Shipping Fee</p>
              <p>Free</p>
            </div>
            <hr />
            <div className="cartitems-total-item total-final">
              <h3>Total</h3>
              <h3>${subtotal.toFixed(2)}</h3>
            </div>
          </div>
          <button className="checkout-btn" onClick={() => navigate('/order')}>
            PROCEED TO CHECKOUT
          </button>
        </div>
        <div className="cartitems-promocode">
          <p>If you have a promo code, enter it here</p>
          <div className="cartitems-promobox">
            <input type="text" placeholder="promo code" />
            <button>Submit</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItems;