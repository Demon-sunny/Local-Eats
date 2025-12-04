import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/useCart";

export default function Navbar() {
  const { cart } = useCart();
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="w-full bg-white shadow-md px-6 py-4 flex items-center justify-between sticky top-0 z-50">

      {/* Left Section: Logo */}
      <div className="flex items-center gap-6">

        {/* Logo */}
        <h1
          onClick={() => {
            if (user) {
              switch (user.role) {
                case "store":
                  navigate("/store-dashboard");
                  break;
                case "delivery":
                  navigate("/delivery-dashboard");
                  break;
                case "admin":
                  navigate("/admin");
                  break;
                case "customer":
                default:
                  navigate("/home");
                  break;
              }
            } else {
              navigate("/");
            }
          }}
          className="text-2xl font-bold text-orange-600 cursor-pointer"
        >
          LocalEats
        </h1>
      </div>

      {/* Right Section: Search + Cart */}
      <div className="flex items-center gap-6">
        {user ? (
          <div className="relative" ref={dropdownRef}>
            <span
              onClick={() => setShowDropdown(!showDropdown)}
              className="font-semibold cursor-pointer"
            >
              Hello, {user.name} ▼
            </span>
            {showDropdown && (
              <div className="absolute right-0 mt-2 w-48 bg-white border rounded shadow-lg z-50">
                <div
                  onClick={() => {
                    navigate("/profile");
                    setShowDropdown(false);
                  }}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                >
                  View Profile
                </div>
                <div
                  onClick={() => {
                    localStorage.removeItem("token");
                    localStorage.removeItem("user");
                    alert("Logged out successfully");
                    navigate("/");
                    window.location.reload();
                  }}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-red-600"
                >
                  Logout
                </div>
              </div>
            )}
          </div>
        ) : (
          <span
            onClick={() => navigate("/login")}
            className="cursor-pointer font-semibold"
          >
            Login
          </span>
        )}
        <span
          onClick={() => navigate("/search")}
          className="cursor-pointer text-xl"
        >
          🔍
        </span>

        {/* Cart Icon */}
        <span
          onClick={() => navigate("/cart")}
          className="cursor-pointer text-2xl relative"
        >
          🛒
          {cart.length > 0 && (
            <span className="absolute -top-2 -right-3 bg-red-600 text-white text-sm px-2 py-0.5 rounded-full">
              {cart.length}
            </span>
          )}
        </span>


      </div>
    </div>
  );
}
