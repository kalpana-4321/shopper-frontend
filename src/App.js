import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ShopContextProvider } from "./Context/ShopContext";
import CartPage from "./Pages/Cart";
import { Shop } from "./Pages/Shop";
import { Product } from "./Pages/Product";
import { ShopCategory } from "./Pages/ShopCategory";

import banner_mens from "./Assets/banner_mens.png";
import banner_womens from "./Assets/banner_women.png";
import banner_kids from "./Assets/banner_kids.png";
import { LoginSignup } from "./Pages/LoginSignup";
import { Navbar } from "./Components/Navbar/Navbar";
import Checkout from "./Components/Payment/Checkout";
import ProtectedRoute from "./Components/ProtectedRoute/ProtectedRoute";

function App() {
  return (
    <div>
      <ShopContextProvider>
        <Router>
          <Routes>
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Shop />
                </ProtectedRoute>
              }
            />
            <Route
              path="/mens"
              element={
                <ProtectedRoute>
                  <ShopCategory category="men" banner={banner_mens} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/womens"
              element={
                <ProtectedRoute>
                  <ShopCategory category="women" banner={banner_womens} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/kids"
              element={
                <ProtectedRoute>
                  <ShopCategory category="kid" banner={banner_kids} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/product/:productId"
              element={
                <ProtectedRoute>
                  <Product />
                </ProtectedRoute>
              }
            />
            <Route
              path="/cart"
              element={
                <ProtectedRoute>
                  <CartPage />
                </ProtectedRoute>
              }
            />

            {/* 2. Fixed the component name here to match the import above */}
            <Route
              path="/order"
              element={
                <ProtectedRoute>
                  <Checkout />
                </ProtectedRoute>
              }
            />

            <Route path="/login" element={<LoginSignup />} />

            <Route
              path="*"
              element={
                <div style={{ textAlign: "center", marginTop: "50px" }}>
                  <h1>404 - Page Not Found</h1>
                  <p>The page you are looking for does not exist.</p>
                </div>
              }
            />
          </Routes>
        </Router>
      </ShopContextProvider>
    </div>
  );
}

export default App;
