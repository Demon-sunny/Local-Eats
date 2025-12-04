import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

// ⭐ Cart Context Provider
import CartProvider from "./context/CartProvider.jsx";

// ⭐ React Router
// import { BrowserRouter } from "react-router-dom"; // Removed duplicate

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <CartProvider>
      <App />
    </CartProvider>
  </React.StrictMode>
);
