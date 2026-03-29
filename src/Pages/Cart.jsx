import React from 'react';
import CartItems from '../Components/CartItems/CartItems';
import { Navbar } from '../Components/Navbar/Navbar';

const CartPage = () => {
  return (
    <div>
      <Navbar/>
      <CartItems />
    </div>
  );
};

export default CartPage;