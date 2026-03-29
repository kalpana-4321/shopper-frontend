import React, { useContext } from 'react'
import './Checkout.css'
import { ShopContext } from '../../Context/ShopContext';

const Checkout = () => {
  const { all_product, cartItems } = useContext(ShopContext);

  // Calculate real totals
  const subtotal = all_product.reduce((sum, item) => {
    return sum + (cartItems[item.id] || 0) * item.new_price;
  }, 0);

  return (
    <div className='checkout'>
      <div className="checkout-left">
        <h1>Delivery Information</h1>
        <div className="multi-fields">
          <input type="text" placeholder='First name' required />
          <input type="text" placeholder='Last name' required />
        </div>
        <input type="email" placeholder='Email address' required />
        <input type="text" placeholder='Street' required />
        <div className="multi-fields">
          <input type="text" placeholder='City' required />
          <input type="text" placeholder='State' required />
        </div>
        <input type="text" placeholder='Phone' required />
      </div>

      <div className="checkout-right">
        <div className="cartitems-total">
          <h1>Cart Totals</h1>
          <div>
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
            <div className="cartitems-total-item">
              <h3>Total</h3>
              <h3>${subtotal.toFixed(2)}</h3>
            </div>
          </div>

          <div className="payment-method">
            <h2>Payment Method</h2>
            <div className="cod-option">
              <input type="radio" name="payment" id="cod" defaultChecked />
              <label htmlFor="cod">Cash on Delivery (COD)</label>
            </div>
          </div>

          <button onClick={() => alert("Order Placed Successfully!")}>
            PLACE ORDER
          </button>
        </div>
      </div>
    </div>
  )
}

export default Checkout;