import React from "react";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  const user = localStorage.getItem("nepbuy-userid");
  
  if (!user) {
   return <Navigate to="/login" />;
  }

  return children;
  
}

export default ProtectedRoute;
