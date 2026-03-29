import React, { useContext, useRef } from "react";
import "./Navbar.css";
import logo from "../../Assets/kalpanalogo.png";
import cart_icon from "../../Assets/Cart_icon.png";
import nav_dropdown from "../../Assets/nav_dropdown.png";
import { NavLink, useNavigate } from "react-router-dom";
import { ShopContext } from "../../Context/ShopContext";

export const Navbar = () => {
  const { getTotalCartItems } = useContext(ShopContext);
  const menuRef = useRef();
  const navigate = useNavigate();

  const handlelogout = () => {
    localStorage.removeItem('nepbuy-userid');
    navigate('/login');
    
    menuRef.current.classList.remove("nav-menu-visible");
  };

  const dropdown_toggle = (e) => {
    menuRef.current.classList.toggle("nav-menu-visible");
    e.target.classList.toggle("open");
  };

  return (
    <div className="navbar">
      <div className="nav-logo" onClick={() => navigate('/')}>
        <img src={logo} alt="logo" />
        <p>YOUR SHOP</p>
      </div>

      <img
        className="nav_dropdown"
        onClick={dropdown_toggle}
        src={nav_dropdown}
        alt="menu-toggle"
      />

      <ul ref={menuRef} className="nav-menu">
        <li onClick={dropdown_toggle}><NavLink to="/">Shop</NavLink></li>
        <li onClick={dropdown_toggle}><NavLink to="/mens">Men</NavLink></li>
        <li onClick={dropdown_toggle}><NavLink to="/womens">Women</NavLink></li>
        <li onClick={dropdown_toggle}><NavLink to="/kids">Kids</NavLink></li>
        
        
        <li className="nav-m-link" onClick={handlelogout}>Logout</li>
        <li className="nav-m-link">
            <NavLink to="/cart">Cart ({getTotalCartItems()})</NavLink>
        </li>
      </ul>

      
      <div className="nav-login-cart">
        <button onClick={handlelogout}>Logout</button>
        <div className="nav-cart-wrapper">
          <NavLink to="/cart">
            <img src={cart_icon} alt="cart" />
          </NavLink>
          <div className="nav-cart-count">{getTotalCartItems()}</div>
        </div>
      </div>
    </div>
  );
};