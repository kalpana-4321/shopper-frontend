import { createContext, useState, useEffect, useCallback } from "react";
import all_product from "../Assets/all_product";

export const ShopContext = createContext(null);

const getDefaultCart = () => {
  let cart = {};
  all_product.forEach((product) => {
    cart[product.id] = 0;
  });
  return cart;
};

export const ShopContextProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(getDefaultCart());
  const userId = localStorage.getItem("nepbuy-userid");
  const API_BASE_URL = "https://backend-nz1l.onrender.com/auth";

  useEffect(() => {
    if (userId) {
      fetch(`${API_BASE_URL}/getallcartitem/${userId}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.success) {
            const backendCart = getDefaultCart();
            data.products.forEach((item) => {
              backendCart[item.product_id] = item.numberOfTimes;
            });
            setCartItems(backendCart);
          }
        })
        .catch((err) => console.error("Error fetching cart:", err));
    }
  }, [userId]);

  const cartAction = async (url, itemId, method = "POST") => {
    if (!userId) {
      alert("Please login to manage your cart");
      return false;
    }

    try {
      const response = await fetch(url, {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: userId, product_id: String(itemId) }),
      });
      return await response.json();
    } catch (error) {
      console.error("Cart API Error:", error);
      return { success: false };
    }
  };

  const addToCart = async (itemId) => {
    const res = await cartAction(`${API_BASE_URL}/addtocart`, itemId);
    if (res.success) {
      setCartItems((prev) => ({ ...prev, [itemId]: (prev[itemId] || 0) + 1 }));
    }
  };

  const removeFromCart = async (itemId) => {
    const res = await cartAction(`${API_BASE_URL}/removefromcart`, itemId);
    if (res.success) {
      setCartItems((prev) => ({
        ...prev,
        [itemId]: prev[itemId] > 0 ? prev[itemId] - 1 : 0,
      }));
    }
  };

  const getTotalCartAmount = () => {
    let totalAmount = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        let itemInfo = all_product.find((product) => product.id === Number(item));
        if (itemInfo) {
          totalAmount += itemInfo.new_price * cartItems[item];
        }
      }
    }
    return totalAmount;
  };

  const getTotalCartItems = () => {
    let totalItem = 0;
    for (const item in cartItems) {
      totalItem += cartItems[item];
    }
    return totalItem;
  };

  const contextValue = {
    all_product,
    cartItems,
    addToCart,
    removeFromCart,
    getTotalCartAmount,
    getTotalCartItems,
  };

  return <ShopContext.Provider value={contextValue}>{children}</ShopContext.Provider>;
};